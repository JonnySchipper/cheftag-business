# Deploying Cheftag Solutions Marketing Site

## Deploy to Vercel

### Option 1: Vercel CLI (Recommended)

1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```

2. Navigate to the project directory:
   ```bash
   cd C:\Users\jonny\projects\cheftag-business
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? **Your Vercel account**
   - Link to existing project? **N** (create new)
   - Project name? **cheftag-business**
   - Directory? **./**
   - Override settings? **N**

5. For production deployment:
   ```bash
   vercel --prod
   ```

### Option 2: GitHub Integration

1. Push the project to GitHub:
   ```bash
   cd C:\Users\jonny\projects\cheftag-business
   git init
   git add .
   git commit -m "Initial commit - Cheftag marketing site"
   git remote add origin https://github.com/YOUR_USERNAME/cheftag-business.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) and log in
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

### Option 3: Drag & Drop

1. Run `npm run build` locally
2. Go to [vercel.com/new](https://vercel.com/new)
3. Drag the `.next` output folder or the entire project folder to the dashboard

---

## Configure DNS for cheftagsolutions.com

### Add Domain in Vercel

1. After deploying, go to your Vercel dashboard
2. Select your project → **Settings** → **Domains**
3. Add `cheftagsolutions.com`
4. Vercel will provide DNS records to add

### DNS Configuration (at your registrar)

Add the following records at your domain registrar (GoDaddy, Namecheap, Google Domains, etc.):

| Type | Name | Value |
|------|------|-------|
| A | @ | `76.76.21.21` (Vercel's Anycast) |
| CNAME | www | `cname.vercel-dns.com` |

Or alternatively, add Vercel's provided values:

- `@` (A record): `76.76.21.21`
- `www` (CNAME): `alias.vercel-dns.com`

### Verification

- Vercel will automatically check SSL certificates
- DNS changes may take up to 48 hours to propagate
- Use `nslookup cheftagsolutions.com` to verify DNS

---

## Environment Variables

This marketing site doesn't require any environment variables for the core functionality.

However, if you plan to add features later, you may need:

```bash
# Optional: Google Analytics ID
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Optional: Email service (for contact form)
RESEND_API_KEY=re_xxxxx
```

To add environment variables in Vercel:
1. Project Settings → **Environment Variables**
2. Add each variable with the appropriate scope (Production, Preview, Development)

---

## Verify the Site is Working

1. **Local verification:**
   ```bash
   cd C:\Users\jonny\projects\cheftag-business
   npm run dev
   ```
   Visit `http://localhost:3000`

2. **Production verification:**
   - Visit your Vercel deployment URL (e.g., `cheftag-business.vercel.app`)
   - Check all pages load without errors
   - Test the demo form submission
   - Verify DNS propagation once configured

3. **Checklist:**
   - [ ] Home page loads with hero section
   - [ ] Navigation links work (Features, Pricing, About)
   - [ ] Mobile responsive (test at 375px width)
   - [ ] Demo form submits successfully
   - [ ] Footer links work (Privacy, Terms, Contact)
   - [ ] Dark theme renders correctly
   - [ ] SSL certificate active (HTTPS)

---

## Project Structure

```
cheftag-business/
├── app/
│   ├── api/
│   │   └── demo/
│   │       └── route.ts       # Demo form API
│   ├── components/
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── demo/
│   │   └── page.tsx
│   ├── features/
│   │   └── page.tsx
│   ├── privacy/
│   │   └── page.tsx
│   ├── pricing/
│   │   └── page.tsx
│   ├── terms/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx              # Home
├── VERCEL.json
└── package.json
```

---

## Troubleshooting

### Build Fails
- Ensure Node.js 18+ is installed: `node --version`
- Clear cache: `rm -rf node_modules .next`
- Reinstall: `npm install`

### Domain Not Working
- Wait 48 hours for DNS propagation
- Verify DNS records are correct
- Check Vercel domain verification status

### SSL Certificate Issues
- Vercel auto-provisions SSL
- If issues persist, go to Settings → Domains → Refresh SSL
