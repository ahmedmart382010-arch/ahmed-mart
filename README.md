# Ahmed Mart — Online Store (Render Ready)

Ye Ahmed Mart ka static online store hai: koi server, koi database nahi, sirf files hain.
Design, sections, product listing, cart, WhatsApp order, logo aur cPanel sab tayyar hai.

**WhatsApp number (0312 5079552) aur email (ahmedmart382010@gmail.com) lag chuke hain.**
Ahmed ke apne Import Mart store (importmart.onrender.com) se **saare 86 products,
un ke rates, tafseel (English/Urdu) aur 270 photos copy kar ke laga diye gaye hain.**
Neeche Render par live karne ka step by step tareeqa likha hai.

## Files

| File | Kaam |
|---|---|
| `index.html` | Storefront ka design aur structure (CSS isi file mein hai) |
| `app.js` | Saari functionality: products, cart, search, EN/Urdu, detail view. WhatsApp number aur email oopar CONFIG mein lage hue hain |
| `catalog.json` | Products ki list (86 products, Ahmed ke Import Mart store se copy kiye hue) |
| `assets/` | Logo (`logo.png`) aur 270 product photos ka folder |
| `cpanel.html` | Product add/edit/delete + Publish (username/password login ke saath) |
| `admin.html` | Wahi kaam, baghair login ke |
| `render.yaml` | Render par one-click static site banane ki settings |

## Step 1: WhatsApp number aur email (ho gaya ✅)

- WhatsApp order number **0312 5079552** `app.js` ke CONFIG mein lag chuka hai
  (international format `923125079552`). Checkout ka order aur oopar wali
  green strip dono isi number par WhatsApp kholte hain.
- Email **ahmedmart382010@gmail.com** bhi CONFIG aur footer mein lag chuki hai.
- Kabhi number/email badalna ho to sirf `app.js` ke oopar wale `CONFIG`
  hisse mein badlein, baaki kuch chherne ki zaroorat nahi.
- WhatsApp group ka link ho to `whatsappGroupLink` mein daal dein; na ho to
  top strip seedha Ahmed ke number par chat kholegi.

## Step 2: GitHub par repo banayein

1. [github.com](https://github.com) par apni email **ahmedmart382010@gmail.com** se account banayein / login karein. Password aur verification Ahmed khud karega — password kisi ko chat mein na bhejein.
2. **New repository** banayein, naam maslan `ahmed-mart` rakhein.
3. Is project ki saari files (index.html, app.js, catalog.json, assets folder,
   admin.html, cpanel.html, render.yaml) repo mein upload kar dein.
   GitHub website par **Add file → Upload files** se bhi ho jata hai.

## Step 3: Render par live karein

1. [render.com](https://render.com) par account banayein (GitHub se sign in sab se asaan hai, ya email ahmedmart382010@gmail.com use karein). Password/verification khud karein, kisi ko na bhejein.
2. **New → Blueprint** chunein, apna GitHub repo select karein —
   `render.yaml` ki wajah se settings khud lag jayengi. **Apply** dabayein.
   - Ya phir **New → Static Site** bana kar: repo select karein,
     Build Command khaali rakhein, Publish Directory `.` (dot) rakhein.
3. Ek do minute mein Render aap ko live link de dega, maslan:
   `https://ahmed-mart.onrender.com` (agar ye naam available ho)
4. Link mobile par khol kar check karein: products 2 per row nazar aayein,
   cart, search aur EN | اردو toggle kaam karein.

Is ke baad jab bhi GitHub repo mein koi tabdeeli hogi (maslan cPanel se Publish),
Render khud taqreeban 1 minute mein website update kar dega.

## Step 4: Naye products daalein / purane badlein (cPanel)

86 products pehle se lage hue hain. Naya product daalna ho ya rate/photo badalna ho to cPanel use karein:

1. Apni live website ke aakhir mein `/cpanel.html` laga kar kholein,
   maslan `https://aap-ka-store.onrender.com/cpanel.html`
2. Pehli dafa apna **username/password** bana lein
   (sirf isi mobile/browser mein save hota hai, kahin bheja nahi jata).
3. **Naya Product** form bharein: naam, qeemat (asal rate jo rakhna hai),
   purani/market qeemat, category, lot tag (Amazon USA / Hong Kong / China),
   photos (khud 1200px tak chhoti ho jati hain), description, tagline,
   specifications (har line mein ek, maslan `Size: Bara`), stock on/off.
   Urdu wale khane bharne se Urdu mode mein wohi tafseel nazar aayegi.
4. **Product Save** dabayein. Naya product list mein sab se oopar aayega.
5. Live karne ke liye neeche **Publish to Store** wala hissa bharein:
   GitHub username, repo ka naam, branch `main`, aur GitHub token.
   - Token banane ka tareeqa cPanel ke andar likha hai
     (GitHub → Settings → Developer settings → Fine-grained tokens,
     sirf store wale repo par **Contents: Read and write** permission).
   - Token sirf aap ke browser mein save rehta hai aur sirf GitHub ko bheja jata hai.
     **Token, password ya OTP kabhi chat mein na bhejein.**
6. **🚀 Publish to Store** dabayein. `catalog.json` aur nayi photos GitHub repo mein
   save hongi, Render khud deploy karega — taqreeban 1 minute mein product live.
7. Token na ho to **catalog.json Download** karke khud GitHub repo mein
   purani file ki jagah upload kar dein (photos alag se `assets/` mein upload karni hongi).

Product edit/delete bhi cPanel ki list se hota hai — tabdeeli ke baad Publish lazmi dabayein.

## catalog.json ka format (reference ke liye)

Har product ek object hai. cPanel ye khud bana deta hai, haath se likhne ki zaroorat nahi:

```json
{
  "id": 1,
  "name": "Product ka naam",
  "price": 850,
  "old_price": 1400,
  "lot_tag": "Amazon USA Lot",
  "category": "Electronics",
  "in_stock": true,
  "is_sample": false,
  "tagline": "Chhoti attractive line",
  "tagline_ur": "اردو ٹیگ لائن",
  "description": "Short description",
  "description_ur": "اردو تفصیل",
  "full_description": "Lambi tafseel",
  "full_description_ur": "اردو لمبی تفصیل",
  "highlights": ["Faida 1", "Faida 2"],
  "highlights_ur": ["فائدہ 1"],
  "specs": ["Size: Bara", "Rang: Kala"],
  "detailed_specs": [["Size", "Bara"], ["Rang", "Kala"]],
  "detailed_specs_ur": [["Size", "Bara"]],
  "image_file": "assets/product-1-1.jpg",
  "images": ["assets/product-1-1.jpg", "assets/product-1-2.jpg"]
}
```

Zaroori rules:

- `specs` hamesha list/array ho — string likhne se website toot sakti hai.
- `price` hamesha wohi rate jo owner ne diya ho.
- `old_price` market rate se 30–40% zyada rakha jata hai (discount badge isi se banta hai).
- Naya product array ke shuru mein rakha jata hai taake sab se oopar nazar aaye.
- Categories store mein asal products se khud banti hain (Electronics, Beauty & Care, Fashion, Kitchen, Watches waghera).

## Store ki khaasiyat

- Oopar green WhatsApp strip + gold visitor counter pill (5,000+ se shuru)
- Slim header: logo, EN | اردو toggle (Urdu mein poori site RTL), search, cart badge
- Rang-birangi intro line, warranty/COD line, flashing trust badge
- Category chips + sort chips (naye, qeemat kam/zyada, discount)
- Product grid: mobile par 2 per row, square photos, koi pagination nahi
- Product card: photo slider (auto-swipe + dots), discount badge, lot tag,
  tagline, green qeemat + kaati hui purani qeemat, cart/wishlist/share buttons,
  out-of-stock halat
- Product detail: bari photos, specifications table, highlights (EN/Urdu),
  market vs Ahmed Mart qeemat ka banner, share link `?product=<id>`
- Cart drawer: quantity barha/ghata, total
- Checkout: naam, mobile, sheher, pata → tayyar WhatsApp order message
- Footer: contact + Store Admin link, mobile bottom navigation
- Navy + gold rang, colorful gradients, halki animations
  (reduced-motion setting ka khayal rakha gaya hai)
- Har button asal mein kaam karta hai — koi dummy button nahi

## Hifazati notes

- Password, OTP ya GitHub token kabhi chat mein na bhejein — token sirf cPanel mein daalein.
- Website ka asal data GitHub repo mein hai; Render sirf usay dikhata hai.
  Repo mehfooz hai to website kahin bhi dobara ban sakti hai.
