import json
from flask import Flask, Response

app = Flask(__name__)
@app.route('/translate/<word>')
def translating(word):
    check = word.lower()    ## lower.() = case insensitive
    translationjson = {}
    try:
        with open("dictionary.json", "r") as file:
            data = json.load(file)
            print(data)
            if check in data:
                translated = data[check]
                translationjson = {"English": word, "Finnish": data[check]}
                return translationjson, translated
            else:
                return
            
    except ValueError:
        response = {
            "message": "invalid number as addend!!!! virheelinne syöte",
            "status": 400
        }

    except TypeError:
        response = {
            "error": "word not found",
            "status": 404
        }
        
        json_response = json.dumps(response)
        http_response = Response(request=json_response, status=400, mimetype="application/json")
        return http_response

@app.errorhandler(404)
def page_not_found(error_code): 
    response = {
        "message": "invalid endpoint:/ virheellinen päätepiste, sivua ei löydy",
        "status": 404
    }
    json_response = json.dumps(response)
    http_response = Response(response=json_response, status=404, mimetype="application/json")
    return http_response

@app.errorhandler(500)
def internal_server_error(error_code):
    response = {
        "error": "word not found"
    }
    json_response = json.dumps(response)
    http_response = Response(response=json_response, status=404, mimetype="application/json")
    return http_response

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)