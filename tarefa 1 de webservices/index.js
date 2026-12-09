alert("CSS FEITO INTEIRAMENTE PELO CHATGPT");
function addTarefa() {
      // 1. div 
      const container = document.getElementById("textbox-container");
      const row = document.createElement("div");
      row.className = "LinhaDeTarefa";

      // 2. textbox
      const input = document.createElement("input");
      input.type = "text";
      input.id = "tarefa";
      input.placeholder = "Digite a Tarefa...";
      // 3. checkbox
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = "check";
      checkbox.addEventListener("change", function() {
        input.disabled = checkbox.checked;
      });
      // 4. botão de remover
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.textContent = "Remover";
      removeBtn.onclick = function() {
        row.remove(); // Deleta a linha toda
      };

      // 5.Botar texto, checkbox, texto do checkbox e botão na linha e em seguida mostrar na pag
      row.appendChild(input);
      row.appendChild(checkbox);
      row.appendChild(document.createTextNode("Concluir"));
      row.appendChild(removeBtn);
      container.appendChild(row);
    }