import os
import easyocr
import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

# Models are now lazy-loaded to prevent blocking startup
model = None
ocr_reader = None

def get_model():
    global model
    if model is None:
        print("Loading SentenceTransformer model...")
        model = SentenceTransformer('all-MiniLM-L6-v2')
    return model

def get_ocr_reader():
    global ocr_reader
    if ocr_reader is None:
        print("Loading EasyOCR model...")
        ocr_reader = easyocr.Reader(['en'], gpu=False)
    return ocr_reader

class SymptomPredictor:
    def __init__(self):
        # MASSIVE KNOWLEDGE BASE (v3.0)
        self.diseases = [
            # --- MUSCULOSKELETAL (ORTHOPEDICS) ---
            {
                "name": "Osteoarthritis (Knee/Joints)",
                "description": "knee pain stiffness swelling crunching sound in knees joint pain worsens with activity reduced range of motion hip pain hands pain",
                "urgency": "Low",
                "hospital_advice": "See a doctor if pain prevents walking or if there is severe redness/warmth.",
                "recommendation": "Physical therapy, weight management, pain relievers (NSAIDs)."
            },
            {
                "name": "Ligament Sprain (ACL/MCL)",
                "description": "sudden popping sound in knee intense pain swelling knee instability inability to bear weight ankle pain twisted ankle bruising",
                "urgency": "Medium",
                "hospital_advice": "Go to urgent care to rule out fractures. RICE method immediately.",
                "recommendation": "Rest, Ice, Compression, Elevation. Crutches may be needed."
            },
            {
                "name": "Plantar Fasciitis",
                "description": "stabbing pain in the bottom of the foot near the heel pain usually worse with the first few steps in the morning heel pain",
                "urgency": "Low",
                "hospital_advice": "Not an emergency. See a podiatrist if persistent.",
                "recommendation": "Stretching exercises, arch supports, ice."
            },
             {
                "name": "Lower Back Pain (Lumbago)",
                "description": "dull aching sensation in the lower back muscle spasms pain that radiates to the leg sciatica difficulty standing straight heavy lifting injury",
                "urgency": "Medium",
                "hospital_advice": "Seek help if accompanied by loss of bladder control or leg numbness (Cauda Equina).",
                "recommendation": "Heat/Ice, gentle stretching, avoid heavy lifting."
            },

            # --- DERMATOLOGY ---
            {
                "name": "Eczema (Atopic Dermatitis)",
                "description": "dry cracked skin itching redness small raised bumps leaking fluid crusting thickened cracked scaly skin",
                "urgency": "Low",
                "hospital_advice": "See a dermatologist if skin is infected (yellow crust, pus).",
                "recommendation": "Moisturizers, steroid creams, avoid triggers."
            },
            {
                "name": "Psoriasis",
                "description": "red patches of skin covered with thick silvery scales dry cracked skin that may bleed itching burning soreness swollen stiff joints",
                "urgency": "Low",
                "hospital_advice": "Not an emergency. Consult a dermatologist.",
                "recommendation": "Topical treatments, light therapy, systemic medications."
            },
            {
                "name": "Hives (Urticaria)",
                "description": "red itchy welts on the skin swelling of the lips eyelids or throat allergic reaction rash",
                "urgency": "Medium",
                "hospital_advice": "EMERGENCY if you have trouble breathing (Anaphylaxis).",
                "recommendation": "Antihistamines (Benadryl), cool compress."
            },

            # --- ENT (EAR, NOSE, THROAT) ---
            {
                "name": "Strep Throat",
                "description": "throat pain difficulty swallowing red and swollen tonsils white patches or streaks of pus on tonsils tiny red spots on soft palate fever swollen lymph nodes",
                "urgency": "Medium",
                "hospital_advice": "Visit urgent care for a rapid strep test.",
                "recommendation": "Antibiotics (Penicillin/Amoxicillin) if bacterial."
            },
            {
                "name": "Sinusitis (Sinus Infection)",
                "description": "thick yellow or greenish mucus from the nose (runny nose) or down the back of the throat blocked or stuffy nose pain tenderness swelling and pressure around redness eyes cheeks nose or forehead",
                "urgency": "Low",
                "hospital_advice": "See a doctor if symptoms last > 10 days or fever > 102°F.",
                "recommendation": "Saline rinse, decongestants, steam inhalation."
            },
            {
                "name": "Otitis Media (Ear Infection)",
                "description": "ear pain feeling of fullness in the ear muffled hearing fluid drainage from the ear fever balance problems",
                "urgency": "Medium",
                "hospital_advice": "See a doctor, especially for children or if pain is severe.",
                "recommendation": "Warm compress, pain drops, antibiotics if bacterial."
            },

            # --- KIDNEY & URINARY (Existing) ---
            {
                "name": "Kidney Stones (Renal Calculi)",
                "description": "severe sharp pain in the side and back below the ribs flank pain pain that radiates to the lower abdomen and groin pain that comes in waves and fluctuates in intensity pink red or brown urine nausea vomiting cloudy or foul-smelling urine persistent need to urinate kidney pain",
                "urgency": "High",
                "hospital_advice": "Seek immediate medical attention if pain is so severe you can't sit still, or if accompanied by nausea/vomiting and fever.",
                "recommendation": "Hydration is key. Pain management required. Visit ER or Urologist."
            },
            {
                "name": "Urinary Tract Infection (UTI)",
                "description": "strong persistent urge to urinate burning sensation when urinating passing frequent small amounts of urine cloudy urine urine that appears red bright pink or cola-colored pelvic pain in women",
                "urgency": "Medium",
                "hospital_advice": "See a doctor within 24 hours. Untreated UTIs can spread to kidneys.",
                "recommendation": "Antibiotics are usually needed. Drink plenty of water and cranberry juice."
            },

            # --- RESPIRATORY (Existing) ---
            {
                "name": "Influenza (Flu)",
                "description": "fever over 100.4 F (38 C) aching muscles chills and sweats headache dry persistent cough fatigue and weakness nasal congestion sore throat",
                "urgency": "Medium",
                "hospital_advice": "Go to hospital if you have difficulty breathing, chest pain, or severe dehydration.",
                "recommendation": "Rest, fluids, antivirals (Tamiflu) if caught early. Isolate to prevent spread."
            },
            {
                "name": "Pneumonia",
                "description": "cough with phlegm or pus fever hygiene chills difficulty breathing severe shortness of breath sharp chest pain when breathing deeply",
                "urgency": "High",
                "hospital_advice": "IMMEDIATE ER VISIT if you have trouble breathing, bluish lips, or confusion.",
                "recommendation": "Requires medical diagnosis. Antibiotics and oxygen therapy often needed."
            },

            # --- CARDIAC (Existing) ---
            {
                "name": "Myocardial Infarction (Heart Attack)",
                "description": "pressure tightness pain or a squeezing or aching sensation in your chest or arms that may spread to your neck jaw or back nausea indigestion heartburn or abdominal pain shortness of breath cold sweat fatigue lightheadedness or sudden dizziness",
                "urgency": "Critical",
                "hospital_advice": "CALL 911 / EMERGENCY SERVICES IMMEDIATELY. Do not drive yourself.",
                "recommendation": "Chew an aspirin if not allergic. Stay calm. This is a life-threatening emergency."
            },

            # --- DIGESTIVE (Existing) ---
            {
                "name": "Appendicitis",
                "description": "sudden pain on the right side of the lower abdomen sudden pain around the navel and then shifts to your lower right abdomen pain that worsens if you cough walk or make other jarring movements nausea and vomiting loss of appetite low-grade fever that may worsen as the illness progresses constipation or diarrhea abdominal bloating",
                "urgency": "High",
                "hospital_advice": "Go to ER immediately. Burst appendix is life-threatening.",
                "recommendation": "Surgery (appendectomy) is typically required. Do not eat/drink anything in preparation for surgery."
            },
            {
                "name": "Gastroenteritis (Stomach Flu)",
                "description": "watery usually nonbloody diarrhea abdominal cramps and pain nausea vomiting or both occasional muscle aches or headache low-grade fever",
                "urgency": "Medium",
                "hospital_advice": "Seek help if you can't keep liquids down for 24 hours, have bloody diarrhea, or signs of dehydration.",
                "recommendation": "Oral rehydration solutions (Pedialyte). BRAT diet (Bananas, Rice, Applesauce, Toast)."
            },
            
            # --- CHRONIC / ENDOCRINE ---
            {
                "name": "Diabetes (Hyperglycemia)",
                "description": "increased thirst frequent urination extreme hunger unexplained weight loss presence of ketones in the urine fatigue irritability blurred vision slow-healing sores high blood sugar",
                "urgency": "Medium",
                "hospital_advice": "Go to ER if you have fruity breath, confusion, or breathing trouble (Ketoacidosis).",
                "recommendation": "Insulin/Medication adjustment, hydration, low-carb diet."
            },
            
            # -- GENERIC ---
             {
                "name": "Generic Viral Infection",
                "description": "mild fever fatigue malaise body aches runny nose mild cough generic sick feeling",
                "urgency": "Low",
                "hospital_advice": "Monitor at home. See doctor if fever persists > 3 days.",
                "recommendation": "Rest, hydration, and symptom management."
            }
        ]
        
        self.descriptions = [d['description'] for d in self.diseases]
        # Lazy load model here or in predict
        # self.disease_embeddings = model.encode(self.descriptions) 
        self._disease_embeddings = None

    @property
    def disease_embeddings(self):
        if self._disease_embeddings is None:
            self._disease_embeddings = get_model().encode(self.descriptions)
        return self._disease_embeddings

    def predict(self, user_text: str):
        # 1. Check for vague input specifically
        if len(user_text.split()) < 3 and user_text.lower() in ["pain", "hurt", "sick"]:
             return {
                "conditions": [],
                "summary": "Please describe your symptoms in more detail (e.g. 'sharp pain in knee when walking')",
                "recommendations": ["Provide more detail"],
                "hospital_advice": ""
            }

        user_embedding = get_model().encode([user_text])
        similarities = cosine_similarity(user_embedding, self.disease_embeddings)[0]
        
        # Sort by best match
        top_indices = similarities.argsort()[-3:][::-1]
        
        results = []
        for idx in top_indices:
            score = similarities[idx]
            # INCREASED THRESHOLD to 0.25 to reduce false positives
            if score > 0.25: 
                disease = self.diseases[idx]
                results.append({
                    "name": disease["name"],
                    "probability": int(score * 100),
                    "urgency": disease["urgency"],
                    "color": "text-red-500" if disease["urgency"] in ["High", "Critical"] else "text-yellow-500" if disease["urgency"] == "Medium" else "text-green-500",
                    "hospital_advice": disease["hospital_advice"],
                    "recommendation": disease["recommendation"]
                })
        
        if not results:
             # Intelligent Fallback
            return {
                "conditions": [],
                "summary": "Symptoms do not match any known specific condition in our database with high confidence. Please consult a doctor.",
                "recommendations": ["Monitor Vitals", "Consult General Practitioner"],
                "hospital_advice": "If you experience severe symptoms like chest pain or difficulty breathing, go to the ER."
            }

        primary = results[0]
        return {
            "conditions": results,
            "summary": f"Analysis based on symptoms suggests: {primary['name']} ({primary['probability']}% match).",
            "recommendations": [primary['recommendation'], "Follow Hospital Advice below."],
            "hospital_advice": primary['hospital_advice']
        }

class RAGPipeline:
    def __init__(self):
        self.chunks = []
        self.chunk_embeddings = None
        self.current_filename = ""
        self.full_text = ""

    async def ingest_document(self, file_path: str, filename: str):
        self.current_filename = filename
        text = ""
        
        # Image Processing (OCR)
        if filename.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
            print(f"OCR Processing for {filename}...")
            try:
                results = get_ocr_reader().readtext(file_path)
                # Join all detected text
                text = " ".join([res[1] for res in results])
                if not text.strip():
                     text = "OCR scanned the image but found no readable text."
            except Exception as e:
                text = f"OCR Error: {str(e)}"
        
        # PDF Processing
        elif filename.lower().endswith('.pdf'):
            try:
                from pypdf import PdfReader
                reader = PdfReader(file_path)
                for page in reader.pages:
                    text += page.extract_text() + "\n"
            except Exception as e:
                 text = f"PDF Error: {str(e)}"
        
        # Text Files
        else:
             with open(file_path, 'r', errors='ignore') as f:
                text = f.read()

        self.full_text = text
        
        # Chunking
        words = text.split()
        chunk_size = 200
        self.chunks = [" ".join(words[i:i+chunk_size]) for i in range(0, len(words), chunk_size)]
        
        if not self.chunks or (len(self.chunks) == 1 and not self.chunks[0].strip()):
            self.chunks = ["No content extracted. Please upload a clearer file."]
            
        self.chunk_embeddings = get_model().encode(self.chunks)
        return len(self.chunks)

    def query_report(self, query: str):
        if self.chunk_embeddings is None:
            return {"answer": "No document loaded.", "context": ""}
        
        # If the query is just a generic "what does this say", return a summary of the first chunk
        if len(query) < 5 or "summary" in query.lower():
             return {
                "answer": "Analysis complete.",
                "context": self.full_text[:500] + "..." # Return start of text
            }

        query_embedding = get_model().encode([query])
        similarities = cosine_similarity(query_embedding, self.chunk_embeddings)[0]
        
        best_idx = similarities.argmax()
        best_chunk = self.chunks[best_idx]
        
        return {
            "answer": f"Analysis of {self.current_filename} found matches.",
            "context": best_chunk
        }
