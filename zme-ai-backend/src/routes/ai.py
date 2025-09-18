from flask import Blueprint, request, jsonify
import requests
import json

ai_bp = Blueprint('ai', __name__)

# Gemini API configuration
GEMINI_API_KEY = "AIzaSyAx_4VgN1eCdfcVTFsaz0PL9VOmy56rLs0"
GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"

@ai_bp.route('/generate', methods=['POST'])
def generate_content():
    try:
        data = request.get_json()
        
        if not data or 'prompt' not in data:
            return jsonify({'error': 'لم يتم تقديم النص المطلوب'}), 400
        
        prompt = data['prompt']
        
        if not prompt.strip():
            return jsonify({'error': 'النص المطلوب فارغ'}), 400
        
        # Prepare request to Gemini API
        headers = {
            'Content-Type': 'application/json',
            'X-goog-api-key': GEMINI_API_KEY
        }
        
        payload = {
            "contents": [
                {
                    "parts": [
                        {
                            "text": prompt
                        }
                    ]
                }
            ]
        }
        
        # Make request to Gemini API
        response = requests.post(GEMINI_API_URL, headers=headers, json=payload, timeout=30)
        
        if response.status_code != 200:
            return jsonify({'error': f'خطأ في API: {response.status_code}'}), 500
        
        result = response.json()
        
        # Extract the generated text
        if 'candidates' in result and len(result['candidates']) > 0:
            if 'content' in result['candidates'][0] and 'parts' in result['candidates'][0]['content']:
                generated_text = result['candidates'][0]['content']['parts'][0]['text']
                return jsonify({'response': generated_text})
        
        return jsonify({'error': 'لم يتم الحصول على استجابة صحيحة من الذكاء الاصطناعي'}), 500
        
    except requests.exceptions.Timeout:
        return jsonify({'error': 'انتهت مهلة الاتصال. يرجى المحاولة مرة أخرى.'}), 408
    except requests.exceptions.RequestException as e:
        return jsonify({'error': f'خطأ في الاتصال: {str(e)}'}), 500
    except Exception as e:
        return jsonify({'error': f'خطأ غير متوقع: {str(e)}'}), 500

@ai_bp.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'message': 'ZME AI Backend is running',
        'developer': 'زياد مجدي الشناوي'
    })

