# 🏝️ Maldives Tourism Landing Page

A stunning, funky yet luxurious single-page landing page for Maldives Tourism built with HTML, CSS, Bootstrap, jQuery, and AJAX.

## 🌟 Features

- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations** - Beautiful scroll animations using AOS library
- **Interactive Components** - Carousels, filterable galleries, and dynamic forms
- **Modern UI/UX** - Funky tropical design with luxury aesthetics
- **Bootstrap 5** - Modern framework for responsive layout
- **jQuery** - Smooth interactions and DOM manipulation
- **Ready to Deploy** - Static HTML/CSS/JS files ready to host

## 📁 File Structure

```
maldives-tourism/
├── index.html          # Main HTML file
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## 🚀 Quick Start

### Option 1: Direct Hosting

1. Download all files (index.html, styles.css, script.js)
2. Upload to your web hosting service
3. Access index.html from your browser

### Option 2: Local Testing

1. Download all files to a folder
2. Open `index.html` in your web browser
3. No server required!

## 🌐 Hosting Options

This website can be hosted on any of these platforms:

### Free Hosting:
- **GitHub Pages** - Free hosting for static sites
- **Netlify** - Drag and drop deployment
- **Vercel** - Zero-config deployment
- **Firebase Hosting** - Google's hosting platform
- **Surge.sh** - Simple static hosting

### Traditional Hosting:
- Any shared hosting (cPanel, Plesk)
- VPS/Cloud servers (AWS, DigitalOcean, Linode)
- WordPress hosting (just upload files)

## 📦 Deployment Instructions

### GitHub Pages:
```bash
# 1. Create a new repository on GitHub
# 2. Upload index.html, styles.css, and script.js
# 3. Go to Settings > Pages
# 4. Select main branch and save
# 5. Your site will be live at username.github.io/repository-name
```

### Netlify:
```bash
# 1. Go to app.netlify.com
# 2. Drag and drop your folder
# 3. Your site is live instantly!
```

### cPanel/Traditional Hosting:
```bash
# 1. Log in to cPanel
# 2. Open File Manager
# 3. Navigate to public_html folder
# 4. Upload index.html, styles.css, and script.js
# 5. Access via your domain
```

## 🎨 Sections Included

1. **Hero Section** - Full-screen hero with animated tropical icons
2. **Why Maldives** - 10 compelling reasons with hover effects
3. **Experiences** - Interactive carousel of activities
4. **Accommodations** - Filterable luxury resort listings
5. **Gallery** - Masonry grid with lightbox functionality
6. **Testimonials** - Client reviews with ratings
7. **Plan Your Trip** - Booking form with package selection
8. **Footer** - Social links and copyright

## 🔧 Customization

### Change Colors:
Edit the CSS variables in `styles.css`:
```css
:root {
    --color-cyan-500: #06b6d4;
    --color-teal-500: #14b8a6;
    /* Add your custom colors */
}
```

### Add More Content:
Edit the data arrays in `script.js`:
```javascript
const reasons = [ /* Your data */ ];
const experiences = [ /* Your data */ ];
const accommodations = [ /* Your data */ ];
```

### Change Images:
Replace the Unsplash URLs in `script.js` with your own images.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔌 External Libraries Used

- **Bootstrap 5.3.2** - CSS Framework
- **jQuery 3.7.1** - JavaScript Library
- **Font Awesome 6.4.0** - Icons
- **AOS 2.3.1** - Scroll Animations
- **Google Fonts** - Playfair Display & Poppins

All libraries are loaded via CDN, so no local installation needed!

## 📝 Backend Integration (Optional)

To connect the booking form to a backend:

1. Edit the form submission in `script.js`
2. Uncomment the AJAX code
3. Point to your backend endpoint:

```javascript
$.ajax({
    url: 'your-backend-endpoint.php',
    method: 'POST',
    data: $(this).serialize(),
    success: function(response) {
        // Handle success
    }
});
```

## 🎯 Performance Tips

- All images are loaded from Unsplash CDN (optimized)
- Minify CSS and JS for production
- Enable GZIP compression on server
- Use a CDN for static assets
- Enable browser caching

## 📄 License

Free to use for personal and commercial projects. Attribution appreciated!

## 🤝 Support

For issues or questions:
- Check browser console for errors
- Ensure all files are in the same directory
- Verify internet connection (for CDN libraries)

## ✨ Credits

- Design inspired by modern travel websites
- Images from Unsplash
- Icons from Font Awesome
- Animations from AOS Library

---

**Enjoy your Maldives Tourism Website! 🌴🌊✨**

Made with ❤️ for Paradise Seekers