import os
import re

html_files = ["index.html", "services.html", "projects.html", "reviews.html", "contact.html"]
base_dir = r"c:\Users\acer pc\OneDrive\Desktop\RA development"

ig_svg = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>'
li_svg = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>'
tw_svg = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>'
wa_svg = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 1.9"/><path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1"/></svg>'

for f in html_files:
    path = os.path.join(base_dir, f)
    with open(path, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Replace emojis inside social-link
    content = re.sub(r'(<a[^>]*class="social[^>]*>).*?📸.*?(</a>)', r'\1' + ig_svg + r'\2', content)
    content = re.sub(r'(<a[^>]*class="social[^>]*>).*?💼.*?(</a>)', r'\1' + li_svg + r'\2', content)
    content = re.sub(r'(<a[^>]*class="social[^>]*>).*?🐦.*?(</a>)', r'\1' + tw_svg + r'\2', content)
    content = re.sub(r'(<a[^>]*class="social[^>]*>).*?💬.*?(</a>)', r'\1' + wa_svg + r'\2', content)
    
    # special replacements for contact.html big cards
    if f == "contact.html":
        content = content.replace('📸</div>', '</div>\n' + ig_svg.replace('width="20" height="20"', 'width="40" height="40" style="margin-bottom:14px;color:var(--text-primary);"'))
        content = content.replace('💼</div>', '</div>\n' + li_svg.replace('width="20" height="20"', 'width="40" height="40" style="margin-bottom:14px;color:var(--text-primary);"'))
        content = content.replace('💬</div>', '</div>\n' + wa_svg.replace('width="20" height="20"', 'width="40" height="40" style="margin-bottom:14px;color:var(--text-primary);"'))
        content = content.replace('🐦</div>', '</div>\n' + tw_svg.replace('width="20" height="20"', 'width="40" height="40" style="margin-bottom:14px;color:var(--text-primary);"'))
        # And remove the original font-size container emojis
        content = re.sub(r'<div style="font-size:2.5rem;margin-bottom:14px;"></div>\n', '', content)
        
    with open(path, 'w', encoding='utf-8') as file:
        file.write(content)

# Update CSS weights and transition
css_file = os.path.join(base_dir, "styles/main.css")
with open(css_file, 'r', encoding='utf-8') as file:
    css = file.read()

# Make base font thinner
css = css.replace("body {\n  font-family: 'Inter', sans-serif;\n  background", "body {\n  font-family: 'Inter', sans-serif;\n  font-weight: 300;\n  background")

# Decrease weights globally
css = css.replace("font-weight: 800;", "font-weight: 600;")
css = css.replace("font-weight: 700;", "font-weight: 500;")

# Use strict boundary for replacing social link to not break other things
old_social_css = """.social-link {
  width: 40px; height: 40px;
  background: var(--gradient-card);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  transition: var(--transition);
}
.social-link:hover {
  border-color: var(--border-glow);
  background: rgba(124,58,237,.15);
  transform: translateY(-3px);
  box-shadow: 0 0 16px rgba(124,58,237,.3);
}"""

new_social_css = """.social-link {
  width: 40px; height: 40px;
  background: var(--gradient-card);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  color: var(--text-secondary);
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s ease, border-color 0.4s ease, background 0.4s ease, color 0.4s ease;
}
.social-link svg {
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.social-link:hover {
  border-color: var(--border-glow);
  background: rgba(124,58,237,.15);
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 0 20px rgba(124,58,237,.4);
  color: #fff;
}
.social-link:hover svg {
  transform: scale(1.15);
}"""

if old_social_css in css:
    css = css.replace(old_social_css, new_social_css)
else:
    print("Could not find social CSS block")

with open(css_file, 'w', encoding='utf-8') as file:
    file.write(css)

print("Updates applied successfully.")
