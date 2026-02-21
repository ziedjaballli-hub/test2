document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('subjectsContainer');
    const addRowBtn = document.getElementById('addRowBtn');
    const calcBtn = document.getElementById('calcBtn');
    const template = document.getElementById('rowTemplate');
    const resultArea = document.getElementById('resultArea');
    const finalAverageSpan = document.getElementById('finalAverage');
    const appreciationP = document.getElementById('appreciation');

    // Function to add a new subject block
    function addRow() {
        const clone = template.content.cloneNode(true);
        const deleteBtn = clone.querySelector('.btn-delete');
        
        deleteBtn.addEventListener('click', function(e) {
            e.target.closest('.subject-block').remove();
            resultArea.classList.add('hidden'); // Masquer le résultat si on modifie le tableau
        });

        container.appendChild(clone);
        resultArea.classList.add('hidden'); // Masquer le résultat si on ajoute une ligne
    }

    // Add 3 initial blocks for convenience
    addRow();
    addRow();
    addRow();

    // Event Listeners
    addRowBtn.addEventListener('click', addRow);
    
    calcBtn.addEventListener('click', calculateAverage);

    function calculateAverage() {
        const blocks = container.querySelectorAll('.subject-block');
        let totalPoints = 0;
        let totalCoeffs = 0;
        let isValid = true;

        blocks.forEach(block => {
            const gradeInput = block.querySelector('.input-grade');
            const coeffInput = block.querySelector('.input-coeff');

            const grade = parseFloat(gradeInput.value);
            const coeff = parseFloat(coeffInput.value);

            // Skip empty blocks, but validate if partially filled
            if (isNaN(grade) && isNaN(coeff)) return;

            if (isNaN(grade) || isNaN(coeff)) {
                alert("Veuillez remplir la note et le coefficient pour toutes les matières.");
                isValid = false;
                return;
            }

            if (grade < 0 || grade > 20) {
                alert("Les notes doivent être comprises entre 0 et 20.");
                isValid = false;
                return;
            }

            totalPoints += grade * coeff;
            totalCoeffs += coeff;
        });

        if (!isValid) return;

        if (totalCoeffs === 0) {
            alert("Ajoutez au moins un module avec un coefficient.");
            return;
        }

        const average = totalPoints / totalCoeffs;
        
        // Display Result
        finalAverageSpan.textContent = average.toFixed(2);
        resultArea.classList.remove('hidden');
        
        // Visual feedback for Pass/Fail
        if (average < 10) {
            resultArea.classList.add('fail');
            appreciationP.textContent = "Résultat: Ajourné";
        } else {
            resultArea.classList.remove('fail');
            appreciationP.textContent = "Résultat: Admis";
        }
    }
});
