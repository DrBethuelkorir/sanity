1. PROJECT
Type: document
Attributes:

title: string (required)

slug: slug (unique, required)

status: string (options: draft, published, archived)

featured: boolean

featuredImage: image (with hotspot, crop)

excerpt: text (max 200 chars)

description: array of block (rich text)

clientName: string

clientWebsite: url

year: number

duration: string (e.g., "3 months")

role: string (your role in project)

teamSize: number

categories: array of reference to Category

technologies: array of reference to Skill

links: array of link objects

content: array of portable text blocks

gallery: array of gallery items

seo: seo object

orderRank: string (for manual sorting)

2. PAGE
Type: document
Attributes:

title: string (required)

slug: slug (unique)

pageType: string (options: about, contact, services, custom)

sections: array of section objects

seo: seo object

publishedAt: datetime

showInNav: boolean

navOrder: number

3. SETTINGS
Type: document (singleton)
Attributes:

siteTitle: string

siteDescription: text

siteUrl: url

logo: image

favicon: image

contactEmail: email

contactPhone: string

address: text

socialLinks: array of social objects

navigation: array of nav items

footerText: text

copyright: string

googleAnalyticsId: string

defaultSeo: seo object

4. CATEGORY
Type: document
Attributes:

name: string

slug: slug

description: text

icon: string (icon name)

color: string (hex code)

order: number

5. TESTIMONIAL
Type: document
Attributes:

quote: text (required)

authorName: string

authorRole: string

company: string

authorImage: image

project: reference to Project

featured: boolean

rating: number (1-5)

date: date

6. SKILL
Type: document
Attributes:

name: string

slug: slug

type: string (options: technical, design, soft, tool)

level: number (1-10)

icon: string

color: string

years: number

category: reference to SkillCategory

showOnHome: boolean

order: number

7. EXPERIENCE
Type: document
Attributes:

jobTitle: string

company: string

companyLogo: image

companyUrl: url

location: string

employmentType: string (full-time, part-time, contract, freelance)

startDate: date

endDate: date

current: boolean

description: array of block

achievements: array of string

skills: array of reference to Skill

projects: array of reference to Project

order: number

8. BLOG_POST (Optional)
Type: document
Attributes:

title: string

slug: slug

excerpt: text

content: array of block

coverImage: image

author: reference to Author

categories: array of reference to BlogCategory

tags: array of string

readTime: number

publishedAt: datetime

seo: seo object

🧩 OBJECT TYPES
SEO OBJECT
Type: object
Attributes:

metaTitle: string

metaDescription: text

keywords: array of string

ogImage: image

noIndex: boolean

LINK OBJECT
Type: object
Attributes:

label: string

url: url

type: string (options: external, internal, email, phone)

icon: string

newTab: boolean

SOCIAL LINK OBJECT
Type: object
Attributes:

platform: string (github, linkedin, twitter, etc.)

url: url

username: string

icon: string

display: boolean

GALLERY ITEM OBJECT
Type: object
Attributes:

image: image (with hotspot)

caption: string

alt: string

type: string (image, video)

videoUrl: url (optional)

PROJECT LINK OBJECT
Type: object
Attributes:

type: string (live, github, behance, dribbble, figma, case-study)

label: string

url: url

icon: string

CONTACT FORM FIELD
Type: object
Attributes:

fieldType: string (text, email, textarea, select)

label: string

name: string

placeholder: string

required: boolean

options: array of string (for select)

PORTABLE TEXT BLOCKS
Type: array
Allowed Blocks:

Normal text blocks

Headings (h1-h4)

Blockquotes

Code blocks

Custom image blocks

Video embeds

Divider

Call-to-action buttons

🔗 REFERENCE TYPES
Cross-References:
Project.categories → Category

Project.technologies → Skill

Testimonial.project → Project

Experience.skills → Skill

Experience.projects → Project

BlogPost.author → Author

BlogPost.categories → BlogCategory

🎨 MEDIA TYPES
Image Fields:
featuredImage: Main project/showcase image

authorImage: Person/profile photos

companyLogo: Brand logos

ogImage: Social sharing images

gallery: Multiple project images

logo: Site/brand logo

Image Options:

Hotspot: boolean

Crop: boolean

Alt Text: string (required)

Caption: string

Credit: string

📊 FIELD VALIDATION
Required Fields:
All title fields

All slug fields

Project featuredImage

Testimonial quote

Experience company

Settings siteTitle

Unique Fields:
All slug fields

Settings document (singleton)

Validation Rules:
Email format for email fields

URL format for website fields

Date ranges (end date after start date)

Character limits for excerpts

Array limits (max 5 categories per project)

🔧 UTILITY FIELDS
Sorting & Ordering:
order: number (manual ordering)

orderRank: string (drag-and-drop ordering)

featured: boolean (highlight important items)

publishedAt: datetime (chronological sorting)

Visibility Controls:
published: boolean (draft/published toggle)

showInNav: boolean (navigation visibility)

showOnHome: boolean (homepage featuring)

noIndex: boolean (SEO control)

Metadata Fields:
_createdAt: datetime (auto)

_updatedAt: datetime (auto)

_rev: string (revision ID)

_type: string (document type)

📱 RESPONSIVE CONSIDERATIONS
Image Sizes:
Thumbnail: 400×300px

Medium: 800×600px

Large: 1200×900px

Full: 1920×1080px

Content Breaks:
Mobile excerpt: 120 characters

Tablet excerpt: 160 characters

Desktop excerpt: 200 characters

🚀 QUICK START ESSENTIALS
Minimum Viable Schema:
Project (title, slug, featuredImage, excerpt, categories)

Settings (siteTitle, contactEmail, socialLinks)

Category (name, slug)

Page (about, contact)

Phase 2 Additions:
Skill (name, type, level)

Experience (jobTitle, company, dates)

Testimonial (quote, author, project)

Phase 3 Enhancements:
BlogPost (optional)

Gallery objects

Advanced SEO objects

Custom components