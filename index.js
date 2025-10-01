document.getElementById("calculateBtn").addEventListener("click",function(){
      let height = parseFloat(document.getElementById("height").value) / 100; 
      let weight = parseFloat(document.getElementById("weight").value);
      let age = parseInt(document.getElementById("age").value);
      let gender = document.querySelector('input[name="gender"]:checked');
      if (isNaN(height) || isNaN(weight) || isNaN(age) || !gender) {
        alert("Please fill all fields correctly!");
        return;
      }
      let bmi = (weight / (height * height)).toFixed(2);
      let resultText=`Your BMI: ${bmi}`;
      let feedback="";
      let feedbackClass="";
       if (bmi < 18.5) {
        feedback = "Underweight";
        feedbackClass = "underweight";
      } else if (bmi >= 18.5 && bmi < 24.9) {
        feedback = "Normal weight";
        feedbackClass = "normal";
      } else if (bmi >= 25 && bmi < 29.9) {
        feedback = "Overweight";
        feedbackClass = "overweight";
      } else {
        feedback = "Obese";
        feedbackClass = "obese";
      }
      if (gender.value === "female" && age > 50 && bmi >= 24.5 && bmi < 26) {
        feedback += " (slightly higher range is acceptable for women over 50)";
      }
      document.getElementById("result").innerText = resultText;
      let feedbackBox = document.getElementById("feedback");
      feedbackBox.textContent = feedback;
      feedbackBox.className = "feedback " + feedbackClass;
    });
    document.getElementById("resetBtn").addEventListener("click", function() {
      document.getElementById("height").value = "";
      document.getElementById("weight").value = "";
      document.getElementById("age").value = "";
      document.getElementById('input[name="gender"]').forEach(el=>el.checked=false);
      document.getElementById("result").textContent = "--";
      document.getElementById("feedback").textContent = "";
      document.getElementById("feedback").className = "feedback";
    });