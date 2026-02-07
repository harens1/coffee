# ☕ H-Coffee - Coffee Shop Website

A modern, responsive, and attractive bilingual (Nepali/English) website for H-Coffee specialty coffee shop built with HTML, CSS, and JavaScript.

**Location:** गुर्जुधारा, काठमाडौं (Gurjudhara, Kathmandu)  
**Contact:** +977 984-1083883

## 🌟 Complete Features

### 📱 Navigation
- Smooth scrolling navigation with 7 sections
- Mobile-responsive hamburger menu
- Active link highlighting on scroll
- Fixed navbar with scroll effect

### 🏠 Home Section
- Full-screen hero with coffee background
- Bilingual taglines (Nepali & English)
- Three call-to-action buttons with icons
- Animated scroll indicator

### 📖 About Section (हाम्रो कथा)
- Detailed story in both languages
- High-quality coffee shop image
- Three feature icons (Organic, Love, Community)
- Statistics display (Years, Customers, Menu Items)
- Professional layout with grid design

### 🍽️ Menu Section (हाम्रो मेनु)
- Filterable categories: All, Coffee, Tea, Bakery, Snacks
- 10 menu items with images and prices
- Updated market prices (2026)
- Hover effects on cards
- WhatsApp and Call order buttons

### 📦 Wholesale Section (होल सेल)
- Three wholesale options:
  - Coffee Beans in Packets (250g, 500g, 1kg)
  - Bulk Orders by Kg (5kg+, 10kg+, 25kg+)
  - Business Partnership programs
- Featured card with "लोकप्रिय" badge
- 6 benefits grid with icons
- Prominent CTA section with contact buttons

### 🚚 Delivery Section (डेलिभरी)
- Three delivery methods:
  - Online Order & Delivery
  - Offline Delivery (local area)
  - Dine-In & Takeaway
- Detailed features for each option
- Delivery information box with pricing
- Multiple contact buttons

### 🖼️ Gallery Section (ग्यालरी)
- 6 high-quality images
- Hover zoom effects
- Overlay with search icon
- Grid layout responsive design

### 💬 Testimonials (ग्राहक प्रतिक्रिया)
- 3 customer reviews with 5-star ratings
- Customer names and roles
- Beautiful card design on coffee background

### 📞 Contact Section (सम्पर्क)
- 4 info cards: Address, Phone, Email, Hours
- Bilingual contact information
- Clickable phone number
- WhatsApp quick link
- Contact form with validation
- Embedded Google Maps (Gurjudhara location)

### 🔗 Footer
- Three-column layout
- About H-Coffee with social links
- Quick navigation links
- Contact information with delivery note
- Copyright notice

## 🎨 Features

- **Modern Design**: Warm coffee-themed color palette with smooth animations
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Menu**: Filterable menu with categories (Coffee, Tea, Bakery, Snacks)
- **Wholesale Section**: Coffee beans in packets (250g, 500g, 1kg) and bulk orders (per kg)
- **Business Partnership**: Special pricing for hotels, restaurants, and offices
- **Delivery Options**: Online delivery, offline delivery, and dine-in services
- **Multiple Order Methods**: WhatsApp, phone call, and in-store ordering
- **Image Gallery**: Beautiful photo gallery with hover effects
- **Contact Form**: Functional contact form for customer inquiries
- **WhatsApp Integration**: Direct ordering via WhatsApp button
- **Social Media Links**: Facebook, Instagram, TikTok integration
- **Google Maps**: Embedded location map (Gurjudhara, Kathmandu)
- **Customer Testimonials**: Social proof section
- **Bilingual Content**: Nepali and English text
- **SEO Optimized**: Clean semantic HTML structure

## 📁 File Structure

```
coffee-shop-website/
│
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## 🚀 Quick Start

1. **Download/Clone** all files to your computer
2. **Open** `index.html` in any modern web browser
3. **Customize** the content:
   - Change business name from "Himalayan Brew" to your shop name
   - Update contact information (phone, email, address)
   - Modify menu items and prices
   - Replace placeholder images with your own photos
   - Update social media links

## ✏️ Customization Guide

### Business Information
- **Name**: H-Coffee
- **Location**: गुर्जुधारा, काठमाडौं (Gurjudhara, Kathmandu)
- **Services**: Online delivery, offline delivery, dine-in, and takeaway

### Update Contact Information
In `index.html`, find the Contact section and update:
- **Phone**: Replace `+977 980-0000000` with your actual number
- **Email**: Replace `info@hcoffee.com.np` with your email
- **Address**: Currently set to Gurjudhara, Kathmandu

### Modify Menu Items
In `index.html`, find the Menu section and edit:
- Item names
- Descriptions
- Prices (currently in Rs.)
- Categories

### Update WhatsApp Number
Find this line in `index.html`:
```html
<a href="https://wa.me/9779800000000?text=Hello! I'd like to place an order"
```
Replace `9779800000000` with your WhatsApp number (include country code).

### Change Colors
In `styles.css`, modify the CSS variables at the top:
```css
:root {
    --coffee-brown: #6F4E37;
    --dark-brown: #3E2723;
    --cream: #F5E6D3;
    --beige: #D7CCC8;
    --dark-green: #2E7D32;
}
```

### Replace Images
The website uses Unsplash images. Replace the image URLs in `index.html` with your own:
- Hero background image
- About section image
- Menu item images
- Gallery images

### Update Google Map
In the Contact section, replace the iframe `src` with your location's embed code from Google Maps.

## 🎯 Pages/Sections

1. **Home** - Hero section with call-to-action buttons
2. **About Us** - Coffee shop story and values
3. **Menu** - Filterable menu with prices (in Rs.)
4. **Wholesale** - Coffee beans in packets and bulk orders with pricing
5. **Delivery Options** - Online delivery, offline delivery, and dine-in information
6. **Gallery** - Photo showcase
7. **Testimonials** - Customer reviews
8. **Contact** - Contact form and information with map

## 💻 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript** - Interactive features
- **Font Awesome** - Icons
- **Google Fonts** - Typography (system fonts used for fast loading)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🔧 Technical Features

- Mobile-first responsive design
- Smooth scroll navigation
- Intersection Observer for scroll animations
- CSS Grid and Flexbox layouts
- Mobile hamburger menu
- Form validation
- Hover effects and transitions
- SEO-friendly structure
- Fast loading optimized code

## 📝 Notes

- All code is commented for easy editing
- Images are loaded from Unsplash (free stock photos)
- No external dependencies except Font Awesome CDN
- Ready to deploy to any web hosting service

## 🌐 Deployment

To deploy this website:

1. **Free Hosting Options**:
   - GitHub Pages
   - Netlify
   - Vercel
   - Firebase Hosting

2. **Upload Files**: Upload all three files (HTML, CSS, JS) to your hosting

3. **Custom Domain**: Point your domain to the hosting service

## 📞 Support

For customization help or questions, refer to the inline comments in the code files.

## 📄 License

Free to use and modify for your coffee shop business.

---

**Enjoy your new coffee shop website! ☕**
