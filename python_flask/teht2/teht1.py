from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/prime_number/<int:numero>')
def checkPrime(numero):
    args = request.args
    onkoprime = True

    if numero < 2:
        onkoprime = False
    else:
        for i in range(2, numero):
            if numero % i == 0:
                onkoprime = False
                break

    return jsonify({
        "Number": numero,
        "isPrime": onkoprime
    })


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)