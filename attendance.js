 function runPayroll() {
      const output = document.getElementById("output");
      output.innerHTML = "";

      // Employees
      const employees = [
        { id: 1, name: "Alice", baseSalary: 30000, onLeave: false, 
          attendanceDays: parseInt(document.getElementById("aliceDays").value), 
          hours: parseInt(document.getElementById("aliceHours").value) },
        { id: 2, name: "Bob", baseSalary: 28000, onLeave: true, 
          attendanceDays: parseInt(document.getElementById("bobDays").value), 
          hours: parseInt(document.getElementById("bobHours").value) },
        { id: 3, name: "Charlie", baseSalary: 35000, onLeave: false, 
          attendanceDays: parseInt(document.getElementById("charlieDays").value), 
          hours: parseInt(document.getElementById("charlieHours").value) },
        { id: 4, name: "Diana", baseSalary: 32000, onLeave: false, 
          attendanceDays: parseInt(document.getElementById("dianaDays").value), 
          hours: parseInt(document.getElementById("dianaHours").value) }
      ];

      const bonuses = [2000, 1500, 1000];
      const payrollBudgetLimit = 100000;
      let totalPayroll = 0;

      // 1. For Loop with continue & break
      output.innerHTML += "1️⃣  Processing Attendance\n";
      for (let i = 0; i < employees.length; i++) {
        if (employees[i].onLeave) {
          output.innerHTML += `Skipping ${employees[i].name} (on leave)\n`;
          continue;
        }

        output.innerHTML += `${employees[i].name} worked ${employees[i].attendanceDays} days.\n`;
        totalPayroll += employees[i].baseSalary;

        if (totalPayroll > payrollBudgetLimit) {
          output.innerHTML += "⚠️ Payroll budget exceeded! Stopping processing.\n\n";
          break;
        }
      }
      output.innerHTML += "\n";

      // 2. While Loop - Working Hours
      output.innerHTML += "2️⃣ Counting Working Hours\n";
      let workingHours = 0;
      let maxHours = employees[0].hours; // check Alice’s hours as example
      while (workingHours < maxHours) {
        workingHours++;
      }
      output.innerHTML += `${employees[0].name} worked ${workingHours} hours today.\n\n`;

      // 3. Do...While Loop - Salary Calculation
      output.innerHTML += "3️⃣ Salary Calculation\n";
      let emp = employees[0]; // Alice as example
      let days = emp.attendanceDays;
      let salary = 0;
      do {
        salary = days * 1000;
        output.innerHTML += `Salary calculated for ${emp.name}: ₹${salary}\n`;
      } while (days > 0 && false); // ensures at least once
      output.innerHTML += "\n";

      // 4. For...In Loop - Employee Details
      output.innerHTML += "4️⃣ Employee Details\n";
      const empObj = { id: employees[2].id, name: employees[2].name, salary: employees[2].baseSalary };
      for (let key in empObj) {
        output.innerHTML += `${key}: ${empObj[key]}\n`;
      }
      output.innerHTML += "\n";

      // 5. For...Of Loop - Bonuses
      output.innerHTML += "5️⃣ Bonuses Applied\n";
      for (let bonus of bonuses) {
        output.innerHTML += `Bonus: ₹${bonus}\n`;
      }
    }