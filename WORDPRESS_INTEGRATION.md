# WordPress Integration Guide

This guide explains how to integrate this React application into your WordPress website at https://gazagenocide.net.

## Option 1: Deploy and Embed (Recommended)

### Step 1: Deploy the Application
1. Click the **Publish** button in the top-right corner of Lovable
2. Your app will be deployed to a URL like: `https://your-project.lovable.app`
3. Copy this URL

### Step 2: Embed in WordPress
Add this code to a WordPress page or create a custom page template:

```php
<?php
/**
 * Template Name: Gaza Healthcare Documentation
 */
get_header(); ?>

<div id="healthcare-embed" style="width: 100%; min-height: 100vh;">
  <iframe 
    src="https://your-project.lovable.app" 
    width="100%" 
    height="100%" 
    frameborder="0"
    style="min-height: 100vh; border: none;"
    title="Gaza Healthcare Documentation">
  </iframe>
</div>

<script>
  // Auto-resize iframe to match content
  window.addEventListener('message', function(e) {
    if (e.data.type === 'resize') {
      document.getElementById('healthcare-embed').querySelector('iframe').style.height = e.data.height + 'px';
    }
  });
</script>

<?php get_footer(); ?>
```

### Step 3: Create the Page
1. In WordPress admin, go to **Pages → Add New**
2. Set the title to "Attacks on Healthcare"
3. Select the template "Gaza Healthcare Documentation"
4. Set the permalink to `/healthcare/`
5. Publish

---

## Option 2: Static Export and Host in WordPress

### Step 1: Export the Project
1. Connect your GitHub account in Lovable (top-right GitHub button)
2. Push your code to GitHub
3. Clone the repository locally
4. Run these commands:
```bash
npm install
npm run build
```

This creates a `dist` folder with all static files.

### Step 2: Upload to WordPress
1. Upload the entire `dist` folder to: `/wp-content/healthcare/`
2. The structure should be:
```
/wp-content/healthcare/
  ├── index.html
  ├── assets/
  │   ├── index-xxxxx.js
  │   ├── index-xxxxx.css
  │   └── [other assets]
  └── [other files]
```

### Step 3: Create a Custom Page Template
Create a file `/wp-content/themes/your-theme/healthcare-template.php`:

```php
<?php
/**
 * Template Name: Healthcare Static
 */

// Don't load WordPress header/footer
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Attacks on Healthcare Across the Gaza Strip</title>
    <base href="<?php echo content_url('/healthcare/'); ?>">
</head>
<body>
    <div id="root"></div>
    
    <!-- WordPress injects the HTML here -->
    <?php
    $html_file = WP_CONTENT_DIR . '/healthcare/index.html';
    if (file_exists($html_file)) {
        $html = file_get_contents($html_file);
        // Extract body content only
        preg_match('/<body[^>]*>(.*?)<\/body>/is', $html, $matches);
        if (isset($matches[1])) {
            echo $matches[1];
        }
    }
    ?>
    
    <!-- Load scripts -->
    <script type="module" src="<?php echo content_url('/healthcare/assets/'); ?>index-xxxxx.js"></script>
    <link rel="stylesheet" href="<?php echo content_url('/healthcare/assets/'); ?>index-xxxxx.css">
</body>
</html>
```

**Note:** Replace `index-xxxxx.js` and `index-xxxxx.css` with the actual filenames from your build.

---

## Option 3: Subdomain (Best Performance)

### Step 1: Deploy to Lovable
1. Click **Publish** in Lovable
2. Go to **Project Settings → Domains**
3. Add custom domain: `healthcare.gazagenocide.net`

### Step 2: DNS Configuration
In your domain registrar (where gazagenocide.net is hosted):

Add a CNAME record:
```
Type: CNAME
Name: healthcare
Value: [provided by Lovable]
TTL: 3600
```

### Step 3: Link from Main Site
Add a menu item or link in WordPress:
```html
<a href="https://healthcare.gazagenocide.net">Healthcare Documentation</a>
```

---

## Important Notes

### Routing
- All internal navigation uses React Router
- Links between pages (e.g., Memorial Wall → Doctor Profile) work automatically
- No WordPress routing conflicts

### Styling
- The app uses its own design system with dark theme
- It won't inherit WordPress styles (by design)
- All colors use semantic tokens for consistency

### Responsive Design
- Fully responsive on all devices
- Mobile-first approach
- Works in all modern browsers

### Performance
- **Option 1 (iframe)**: Easiest, but adds slight overhead
- **Option 2 (static)**: Good performance, more setup
- **Option 3 (subdomain)**: Best performance, requires DNS setup

---

## Troubleshooting

### Iframe height issues
Add this to the embedded page:
```javascript
setInterval(() => {
  const height = document.body.scrollHeight;
  window.parent.postMessage({ type: 'resize', height }, '*');
}, 100);
```

### Missing assets
Ensure the base URL is correct in the HTML file or use absolute paths.

### Routing not working
Make sure you're using hash routing or configure your server for SPA routing.

---

## Recommended Approach

For https://gazagenocide.net, we recommend **Option 1** (Deploy and Embed):
- ✅ Easiest to maintain
- ✅ Automatic updates when you update in Lovable
- ✅ No technical setup required
- ✅ Preserves all interactivity
- ✅ SEO-friendly with proper meta tags

---

## Questions?

Visit the Contact page within the app or refer to Lovable documentation:
https://docs.lovable.dev
