# MTR GAMING-16 — வெப்சைட்டை ஆன்லைன்ல ஹோஸ்ட் பண்ண & டெய்லி ஆட்டோ-அப்டேட் கைடு

## வழி 1: 10 வினாடியில் ஆன்லைன் லிங்க் (ரொம்ப ஈஸி — Netlify Drop)
1. [app.netlify.com/drop](https://app.netlify.com/drop) பக்கத்தைத் திறக்கவும் (இலவச அக்கவுண்ட்).
2. **`mtr-gaming-website`** ஃபோல்டரை அப்படியே இழுத்து அங்கே போடவும்.
3. உடனேயே உங்களுக்கு ஒரு பப்ளிக் லிங்க் கிடைச்சிடும்! (உதாரணம்: `https://mtr-gaming-16.netlify.app`).
*(குறிப்பு: இந்த வழியில நீங்க எப்ப அப்டேட் பண்ண விரும்புறீங்களோ அப்போ `UPDATE-NOW.bat` டபுள்-கிளிக் பண்ணி, மறுபடியும் இழுத்துப் போட்டா போதும்.)*

---

## வழி 2: தினமும் **தானாகவே ஆட்டோ-அப்டேட்** ஆக (இலவசம் — GitHub Pages)
இந்த வெப்சைட்டில் **`.github/workflows/daily-update.yml`** ஏற்கனவே ரெடியாக இருக்கு!
1. [github.com](https://github.com) சென்று இலவச அக்கவுண்ட் உருவாக்கவும்.
2. **New Repository** உருவாக்கி, பெயர்: `mtr-gaming-website` (**Public** தேர்வு செய்யவும்).
3. இந்த `mtr-gaming-website` ஃபோல்டரில் உள்ள எல்லா ஃபைல்களையும் (`.github` & `.nojekyll` உட்பட) அந்த repo-வில் அப்லோட் செய்யவும்.
4. **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save** அழுத்தவும்.
5. **Settings → Actions → General → Workflow permissions → Read and write permissions → Save** அழுத்தவும்.

✅ முடிந்தது! உங்க வெப்சைட் லிங்க்:
`https://<உங்க-github-username>.github.io/mtr-gaming-website/`

இனி **தினமும் காலை 5:30 AM & மாலை 5:30 PM IST** மணிக்கு GitHub தானாகவே உங்க YouTube சேனலை செக் செய்து, புதிய வீடியோக்கள், லைவ் ஸ்ட்ரீம்ஸ், அதிக வியூஸ் போன டாப் 10 எல்லாவற்றையும் ஆட்டோமேட்டிக்கா அப்டேட் செய்துவிடும்!
