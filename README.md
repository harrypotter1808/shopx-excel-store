# ShopX (React Eâ€‘commerce Demo)

A clean, modern shopping site UI built with **React + Vite** that loads products from Excel files.

## ðŸš€ Live on GitHub Pages

This site is deployed on **GitHub Pages** (free, unlimited updates).

### How to Deploy

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial ecommerce site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repo â†’ **Settings** â†’ **Pages**
   - Under **Source**, select **GitHub Actions**
   - The site will auto-deploy on every push to `main`

Your site will be live at: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

## ðŸ“Š Updating Products from Excel

### For Your Boss/Customer (No Coding Required!)

1. Go to your GitHub repo in browser
2. Navigate to `public/products.xlsx`
3. Click **"Edit"** or **"Replace file"**
4. Upload the new Excel file
5. Click **"Commit changes"**

The site will automatically rebuild and update within 1-2 minutes! âœ¨

### Excel File Format

Create `public/products.xlsx` with these columns in the **first row**:

| id | name | price | image | description | category |
|----|------|-------|-------|-------------|----------|
| 1 | Product Name | 29.99 | https://... | Description | Category |

**Required columns:** `name`, `price`  
**Optional columns:** `id`, `image`, `description`, `category`

### Quick Test (Development)

While developing, use the **"Upload Excel"** button on the Products page to preview changes instantly without replacing files.

## ðŸ› ï¸ Run Locally

```bash
npm install
npm run dev
```

## ðŸ“ Notes

- Frontend-only demo (no payments/backend)
- Products load from `public/products.xlsx` automatically
- Falls back to demo products if Excel file not found
- GitHub Actions auto-deploys on every push
