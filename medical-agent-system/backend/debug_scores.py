from ai_engine import SymptomPredictor

def test_prediction():
    predictor = SymptomPredictor()
    # The exact query from user screenshot
    query = 'I have severe back pain and flank pain"' 
    
    print(f"Testing Query: {query}")
    print("-" * 30)
    
    from ai_engine import model # Import global model
    user_embedding = model.encode([query])
    similarities = cosine_similarity(user_embedding, predictor.disease_embeddings)[0]
    
    # Print all scores to see what happened
    for idx, score in enumerate(similarities):
        disease = predictor.diseases[idx]
        print(f"{disease['name']}: {score:.4f}")

    print("-" * 30)
    result = predictor.predict(query)
    print("Final Result:", result['conditions'][0]['name'] if result['conditions'] else "No Match")

if __name__ == "__main__":
    import numpy as np
    from sentence_transformers import SentenceTransformer
    from sklearn.metrics.pairwise import cosine_similarity
    
    # Monkey patch to run standalone if needed, or just rely on import
    # But since ai_engine imports these at top level, it should be fine.
    test_prediction()
