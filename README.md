# 🎉 Srivani Tribute Website

A high-end, interactive single-page tribute website celebrating Srivani - The Funny, The Cool, The Legend!

## ✨ Features

### 🎨 Visual Design
- **Sophisticated Pink Gradient Theme** with colors:
  - Light Pink (#FFB6C1)
  - Hot Pink (#FF69B4)
  - Deep Wine (#880E4F)
- **Premium Typography** using Google Fonts:
  - 'Dancing Script' for personal, handwritten feel
  - 'Poppins' for modern, clean look

### 🎭 Interactive Animations
1. **Confetti Burst** - Massive pink and gold party popper animation on page load
2. **Falling Petals** - Continuous gentle pink petal animation in background
3. **Scroll Effects** - Fade-up and zoom-in animations using Intersection Observer API
4. **Hover Effects** - Interactive photo cards with tilt and scale effects

### 🎵 Music Player
- Floating minimalist player in bottom-right corner
- Play/Pause toggle button
- Volume slider control
- Minimize/Maximize functionality
- Auto-pauses when videos play

### 📸 Photo Gallery
- Responsive CSS Grid layout
- 10 Polaroid-style photo cards
- Handwritten-font captions
- Hover tilt effects
- Mobile-responsive

### 🎬 Video Vault
- 3 video players with glassmorphism styling
- Auto-pause other videos when one plays
- Responsive video frames
- Custom captions

### 📱 Responsive Design
- Fully mobile-friendly
- Breakpoints for tablets and phones
- Optimized layouts for all screen sizes

## 🚀 How to Use

### Quick Start
1. Open `index.html` in any modern web browser
2. Enjoy the confetti burst!
3. Scroll through the sections
4. Click the music player to start the piano mood

### Customization Guide

#### 1. Replace Placeholder Images
Find these lines in `index.html`:
```html
<img src="https://via.placeholder.com/400x400/FFB6C1/880E4F?text=Photo+1" alt="Srivani Memory 1">
```

Replace with your actual images:
```html
<img src="images/photo1.jpg" alt="Srivani Memory 1">
```

**Recommended:** Use 400x400px images for best quality.

#### 2. Replace Placeholder Videos
Find these lines in `index.html`:
```html
<source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
```

Replace with your actual videos:
```html
<source src="videos/video1.mp4" type="video/mp4">
```

**Supported formats:** MP4, WebM, Ogg  
**Recommended:** Keep videos under 50MB for faster loading.

#### 3. Replace Background Music
Find this line in `index.html`:
```html
<source src="https://www.bensound.com/bensound-music/bensound-pianomoment.mp3" type="audio/mpeg">
```

Replace with your piano track:
```html
<source src="music/piano-track.mp3" type="audio/mpeg">
```

**Royalty-free music sources:**
- [Bensound.com](https://www.bensound.com)
- [Incompetech.com](https://incompetech.com)
- YouTube Audio Library

#### 4. Customize Photo Captions
Edit the caption text in `index.html`:
```html
<p class="photo-caption">Your Custom Caption Here</p>
```

#### 5. Customize Video Captions
Edit the video caption text in `index.html`:
```html
<p class="video-caption">Your Video Title Here</p>
```

#### 6. Change Color Scheme (Optional)
Edit CSS variables in `styles.css`:
```css
:root {
    --light-pink: #FFB6C1;
    --hot-pink: #FF69B4;
    --deep-wine: #880E4F;
}
```

#### 7. Modify Footer Quote
Edit the quote in `index.html`:
```html
<blockquote class="footer-quote">
    Your custom quote here
</blockquote>
```

#### 8. Add More Photos
Copy this block in `index.html` and paste it in the photo-grid section:
```html
<div class="photo-card scroll-animate">
    <div class="polaroid">
        <img src="your-image.jpg" alt="Description">
        <p class="photo-caption">Your Caption</p>
    </div>
</div>
```

#### 9. Add More Videos
Copy this block in `index.html` and paste it in the video-grid section:
```html
<div class="video-card scroll-animate">
    <div class="video-frame">
        <video controls>
            <source src="your-video.mp4" type="video/mp4">
        </video>
        <p class="video-caption">Your Video Title</p>
    </div>
</div>
```

## 📁 File Structure

```
Srivani_bday/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

**Recommended folder structure for media:**
```
Srivani_bday/
├── index.html
├── styles.css
├── script.js
├── images/
│   ├── photo1.jpg
│   ├── photo2.jpg
│   └── ...
├── videos/
│   ├── video1.mp4
│   ├── video2.mp4
│   └── ...
└── music/
    └── piano-track.mp3
```

## 🌐 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📦 Dependencies

All dependencies are loaded via CDN (no installation required):
- **Canvas Confetti** - For confetti animation
- **Google Fonts** - Dancing Script & Poppins

## 🎯 Technical Features

- **Modular Code** - Well-organized and commented
- **Intersection Observer API** - For scroll animations
- **CSS Grid & Flexbox** - For responsive layouts
- **Glassmorphism** - Modern UI design trend
- **CSS Keyframe Animations** - Smooth transitions
- **Vanilla JavaScript** - No framework dependencies

## 💡 Tips

1. **Image Optimization:** Compress images before uploading for faster load times
2. **Video Formats:** Use MP4 for best browser compatibility
3. **Music Loop:** The background music automatically loops
4. **Mobile Testing:** Test on actual mobile devices for best results
5. **Hosting:** Can be hosted on GitHub Pages, Netlify, or Vercel for free

## 🎨 Design Philosophy

This website follows modern web design principles:
- **Vibrant Colors** - Eye-catching pink gradient theme
- **Smooth Animations** - Micro-interactions for engagement
- **Premium Feel** - Glassmorphism and sophisticated effects
- **User Experience** - Intuitive navigation and controls
- **Responsive** - Beautiful on all devices

## 📝 License

Free to use and customize for personal projects.

## 💖 Credits

Made with love and JavaScript magic for Srivani!

---

**Enjoy celebrating the legend! 🎉**
