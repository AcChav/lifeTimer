function calculateLife() {
            // Get the value from the input field
            const age = document.getElementById('ageInput').value;
            const messageElement = document.getElementById('message');

            if (age === "" || age < 0) {
                messageElement.innerText = "Please enter a valid age.";
                return;
            }

            /************ Your Logic ************/
            var yearLeft = 100 - age;
            var days = yearLeft * 365;
            var weeks = yearLeft * 52;
            var months = yearLeft * 12;
            
            var resultText = "You have " + days + " days, " + weeks + " weeks, and " + months + " months left.";
            /************************************/

            // Display result in the UI
            messageElement.innerText = resultText;
            
            // Still logging to console as requested
            console.log(resultText);
        }