# Tom Floral Website - Hawkhost Deployment Guide

## Complete Step-by-Step Instructions

This guide will walk you through uploading and configuring your Tom Floral website on Hawkhost shared hosting.

---

## Phase 1: Prepare Your Local Files

### Step 1: Download Your Website from Manus

1. Log into your Manus account
2. Go to your Tom Floral project
3. Click on the **Management UI** (right panel)
4. Navigate to the **"Code"** section
5. Click **"Download all files"** button
6. Save the ZIP file to your computer (e.g., `tom-floral-website.zip`)

### Step 2: Extract the ZIP File

1. Right-click on the downloaded ZIP file
2. Select **"Extract All"** (Windows) or **"Extract"** (Mac)
3. Choose a location on your computer (e.g., Desktop or Documents)
4. You should now have a folder called `tom-floral-website`

### Step 3: Build the Website for Production

You need to build the website into a production-ready format. Follow these steps:

**On Windows:**
1. Open Command Prompt or PowerShell
2. Navigate to your project folder:
   ```bash
   cd path\to\tom-floral-website
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
   (or `pnpm install` if you have pnpm installed)
4. Build the website:
   ```bash
   npm run build
   ```
   (or `pnpm build`)
5. Wait for the build to complete (should take 1-2 minutes)

**On Mac/Linux:**
1. Open Terminal
2. Navigate to your project folder:
   ```bash
   cd path/to/tom-floral-website
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Build the website:
   ```bash
   npm run build
   ```
5. Wait for the build to complete

### Step 4: Locate Your Production Files

After the build completes, you'll have a `dist` folder in your project:
- Look for: `tom-floral-website/dist/public/`
- This folder contains all the files you need to upload to Hawkhost

**Files to upload:**
- `index.html` (main page file)
- `assets/` folder (contains CSS and JavaScript)
- `images/` folder (contains all your images)

---

## Phase 2: Upload Files to Hawkhost

### Step 5: Log Into Hawkhost Control Panel

1. Go to **hawkhost.com**
2. Click **"Login"** or **"Client Area"**
3. Enter your Hawkhost account credentials
4. Click **"Sign In"**

### Step 6: Access File Manager

1. In the Hawkhost control panel, look for **"cPanel"** or **"Hosting Control Panel"**
2. Click to enter cPanel
3. Look for **"File Manager"** icon
4. Click **"File Manager"**
5. A new window will open showing your website files

### Step 7: Navigate to Public HTML Folder

1. In the File Manager, you should see a folder structure on the left side
2. Look for **"public_html"** folder (this is your website root)
3. Double-click **"public_html"** to open it
4. You should see it's currently empty or has default files

**Important:** All your website files must go into the `public_html` folder for them to be visible on the internet.

### Step 8: Upload Your Website Files

**Method 1: Using File Manager Upload (Recommended for beginners)**

1. In the File Manager, make sure you're inside the `public_html` folder
2. Look for an **"Upload"** button at the top of the File Manager
3. Click **"Upload"**
4. A file browser will open
5. Navigate to your `tom-floral-website/dist/public/` folder on your computer
6. Select all files and folders:
   - `index.html`
   - `assets` folder
   - `images` folder
7. Click **"Open"** or **"Upload"**
8. Wait for all files to upload (this may take a few minutes depending on your internet speed)

**Method 2: Using FTP (For advanced users)**

If you prefer using FTP:
1. Get your FTP credentials from Hawkhost cPanel
2. Use an FTP client like FileZilla
3. Connect to your Hawkhost FTP server
4. Navigate to the `public_html` folder
5. Upload all files from `dist/public/` to `public_html`

### Step 9: Verify File Upload

1. After upload completes, refresh the File Manager
2. You should see:
   - `index.html` file
   - `assets` folder
   - `images` folder
3. If you see these, your files are uploaded correctly!

---

## Phase 3: Configure Your Domain

### Step 10: Point Your Domain to Public HTML (if not already done)

1. Go back to the main cPanel dashboard
2. Look for **"Addon Domains"** or **"Domains"**
3. Click on it
4. If you haven't already, add your domain here:
   - Enter your domain name (e.g., `tomfloral.com`)
   - Set the document root to `public_html`
   - Click **"Add Domain"**

### Step 11: Wait for DNS Propagation

1. DNS changes can take 24-48 hours to fully propagate
2. During this time, your website may not be accessible
3. You can check the status at: https://www.whatsmydns.net/
4. Enter your domain name to see if it's propagated

---

## Phase 4: Test Your Website

### Step 12: Access Your Website

1. Once DNS has propagated, open your web browser
2. Go to your domain (e.g., `tomfloral.com` or `www.tomfloral.com`)
3. Your Tom Floral website should now be live!

### Step 13: Verify Everything Works

Check the following:

**Navigation:**
- [ ] Click "About" link - should scroll to About section
- [ ] Click "Services" link - should scroll to Services section
- [ ] Click "Special Orders" link - should scroll to Special Orders section
- [ ] Click "Wholesale" link - should scroll to Wholesale Policy section
- [ ] Click "Contact" link - should scroll to Contact section

**Images:**
- [ ] Hero background image displays (Tom Floral showroom)
- [ ] Spring image shows red roses
- [ ] Easter image shows bunny figurines
- [ ] Fall image shows owl figurines
- [ ] Winter image shows deer figurines
- [ ] Tom Floral logo appears in header

**Buttons:**
- [ ] "Get a Quote" button is clickable
- [ ] "Learn More" button is clickable
- [ ] "Explore Now" button (in Latest Collections) is clickable
- [ ] "Get Started" button is clickable

**Responsive Design:**
- [ ] Resize your browser window to test mobile view
- [ ] Website should adapt to smaller screens
- [ ] All text should be readable on mobile

### Step 14: Clear Browser Cache (if needed)

If you still see old images:

**Firefox:**
1. Press `Ctrl+Shift+Delete` (Windows) or `Cmd+Shift+Delete` (Mac)
2. Select "Cached Web Content"
3. Click "Clear Now"
4. Refresh the page

**Chrome:**
1. Press `Ctrl+Shift+Delete` (Windows) or `Cmd+Shift+Delete` (Mac)
2. Select "Cached images and files"
3. Click "Clear data"
4. Refresh the page

**Edge:**
1. Press `Ctrl+Shift+Delete` (Windows) or `Cmd+Shift+Delete` (Mac)
2. Select "Cached images and files"
3. Click "Clear now"
4. Refresh the page

---

## Phase 5: Future Updates

### How to Update Your Website

If you make changes to your website and want to upload the updated version:

1. Make your changes in the Manus project
2. Download the updated files
3. Build the website again: `npm run build`
4. Upload the new files from `dist/public/` to `public_html` on Hawkhost
5. Clear your browser cache to see the changes

**Note:** When uploading updated files, you may need to overwrite the existing files. Most FTP clients and File Managers will ask for confirmation.

---

## Troubleshooting

### Issue: Website shows "404 Not Found" error

**Solution:**
1. Make sure you uploaded files to the `public_html` folder
2. Verify that `index.html` is in the `public_html` folder
3. Check that DNS has propagated (wait 24-48 hours if needed)
4. Try accessing `www.yourdomain.com` instead of just `yourdomain.com`

### Issue: Images are not loading

**Solution:**
1. Make sure the `images` folder was uploaded to `public_html`
2. Check that all image files are in the `images` folder
3. Clear your browser cache
4. Try a different browser to rule out caching issues

### Issue: Website looks broken or styles are missing

**Solution:**
1. Make sure the `assets` folder was uploaded to `public_html`
2. Check that the `assets` folder contains `index-*.css` and `index-*.js` files
3. Clear your browser cache
4. Check browser console for errors (F12 → Console tab)

### Issue: Domain is not working

**Solution:**
1. Wait 24-48 hours for DNS propagation
2. Check DNS status at https://www.whatsmydns.net/
3. Verify domain is pointed to `public_html` in Hawkhost cPanel
4. Contact Hawkhost support if DNS issues persist

---

## Contact Support

If you encounter issues during deployment:

**Hawkhost Support:**
- Visit: https://www.hawkhost.com/support
- Email: support@hawkhost.com
- Phone: Check their website for phone support

**Website Questions:**
- Review this guide again for step-by-step instructions
- Check the Troubleshooting section above

---

## Summary

Your Tom Floral website is now live on Hawkhost! Here's what you accomplished:

✅ Downloaded your website files from Manus
✅ Built the website for production
✅ Uploaded all files to Hawkhost's public_html folder
✅ Configured your domain
✅ Verified all images and functionality
✅ Made your website publicly accessible

**Your website is ready to showcase your handmade natural crafts to wholesale partners and customers!**

---

## Quick Reference Checklist

- [ ] Downloaded website ZIP from Manus
- [ ] Extracted ZIP file to computer
- [ ] Installed dependencies (`npm install`)
- [ ] Built website (`npm run build`)
- [ ] Logged into Hawkhost cPanel
- [ ] Opened File Manager
- [ ] Navigated to public_html folder
- [ ] Uploaded index.html file
- [ ] Uploaded assets folder
- [ ] Uploaded images folder
- [ ] Verified files in public_html
- [ ] Configured domain (if needed)
- [ ] Waited for DNS propagation (24-48 hours)
- [ ] Tested website in browser
- [ ] Verified all images load
- [ ] Tested all navigation links
- [ ] Tested responsive design on mobile
- [ ] Cleared browser cache if needed
- [ ] Website is live and working!
