function nextStep(currentStep) {
    if (currentStep === 1) {
        const name = document.getElementById('studentName').value;
        const group = document.getElementById('studentGroup').value;
        if (!name || !group) { alert('Iltimos, maydonlarni to\'ldiring!'); return; }
        
        document.getElementById('step1').classList.remove('active');
        document.getElementById('step2').classList.add('active');
    } 
    else if (currentStep === 2) {
        const course = document.getElementById('studentCourse').value;
        const ball = document.getElementById('studentBall').value;
        if (!course || !ball) { alert('Iltimos, maydonlarni to\'ldiring!'); return; }

        document.getElementById('step2').classList.remove('active');
        document.getElementById('step3').classList.add('active');
    }
}

function prevStep(currentStep) {
    if (currentStep === 2) {
        document.getElementById('step2').classList.remove('active');
        document.getElementById('step1').classList.add('active');
    } else if (currentStep === 3) {
        document.getElementById('step3').classList.remove('active');
        document.getElementById('step2').classList.add('active');
    }
}

function submitForm() {
    const nb = document.getElementById('studentNb').value;
    if (!nb) { alert('Iltimos, NB sonini kiriting!'); return; }

    const name = document.getElementById('studentName').value;
    const group = document.getElementById('studentGroup').value;
    const course = document.getElementById('studentCourse').value;
    const ball = document.getElementById('studentBall').value;
    const nbCount = parseInt(nb);

    document.getElementById('regForm').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'block';

    document.getElementById('welcomeText').innerHTML = `🎉 Xush kelibsiz, ${name}!`;
    
    document.getElementById('studentDetails').innerHTML = `
        <p><strong>Guruh:</strong> ${group}</p>
        <p><strong>Kurs:</strong> ${course}-kurs talabasi</p>
        <p><strong>To'plangan ball:</strong> ${ball} ball</p>
        <p><strong>NBlar soni:</strong> ${nbCount} ta</p>
    `;

    const warningBox = document.getElementById('warningMessage');
    if (nbCount >= 10) {
        warningBox.innerHTML = `<div class="danger">⚠️ Diqqat! Siz 10 ta yoki undan ko'p NB qilgansiz. O'qishdan qoldingiz!</div>`;
    } else {
        warningBox.innerHTML = ``;
    }
}
