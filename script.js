document.getElementById('bmiForm').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const berat = parseFloat(document.getElementById('berat').value);
    const tinggi = parseFloat(document.getElementById('tinggi').value);
    const resultDiv = document.getElementById('result');

    // Validasi input
    if (isNaN(berat) || isNaN(tinggi) || berat <= 0 || tinggi <= 0) {
        resultDiv.innerHTML = 'Please enter valid and positive numbers.';
        resultDiv.className = 'result show';
        resultDiv.style.backgroundColor = '#95a5a6'; 
        return;
    }

    // Perhitungan BMI
    const tinggiMeter = tinggi / 100;
    const bmi = berat / (tinggiMeter * tinggiMeter);
    const roundedBmi = bmi.toFixed(2);

    let status = '';
    let className = '';

    // Penentuan kategori BMI sesuai standar
    if (bmi < 18.5) {
        status = 'Underweight';
        className = 'underweight';
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        status = 'Normal weight';
        className = 'normal';
    } else if (bmi >= 25 && bmi <= 29.9) {
        status = 'Overweight';
        className = 'overweight';
    } else {
        status = 'Obesity';
        className = 'obesity';
    }

    // Menampilkan hasil
    resultDiv.innerHTML = `<span class="result-text">Your BMI is :</span><br>
                          <span class="result-status">${roundedBmi}</span><br>
                          <span class ='result-text'>Which means you are :</span><br>
                          (${status})`;
    resultDiv.className = `result show ${className}`;
});

