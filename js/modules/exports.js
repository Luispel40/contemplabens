export function initializeExports() {
      document.getElementById('toggleExportButtons').addEventListener('click', function () {
          var exportButtons = document.getElementById('exportButtons');
          var buttonMostrar = document.getElementById('toggleExportButtons');
  
          exportButtons.classList.toggle('visibleButtons');
  
          if (exportButtons.classList.contains('visibleButtons')) {
              buttonMostrar.textContent = 'Ocultar Botoes';
  
              Object.assign(buttonMostrar.style, {
                  'background-color': 'red',
                  'color': 'white',
                  'top': '10px'
              })
          } else {
              buttonMostrar.textContent = 'Baixar Tabela Completa';
  
              Object.assign(buttonMostrar.style, {
                  'background-color': '',
                  'color': '',
                  'top': ''
              })
          }
      });
  
      // Função para buscar dados da tabela HTML com a classe .waffle
      function fetchHTMLTableData() {
          const rows = [];
          const $table = $('.waffle'); // Seleciona a tabela com a classe .waffle
  
          // Clona a tabela original para evitar modificações
          const $tableClone = $table.clone();
  
          // Itera sobre as linhas da tabela clonada
          $tableClone.find('tr').each(function () {
              const currentRow = [];
  
              // Remove a primeira e segunda célula da linha na tabela clonada
              $(this).find('th:eq(0), td:eq(0)').remove(); // Remove a primeira célula
  
              const classList = $(this).attr('class') || '';
              let rowClass = '';
  
              if (classList.includes('imovel')) {
                  rowClass = 'imovel';
              } else if (classList.includes('auto')) {
                  rowClass = 'auto';
              } else if (classList.includes('seguimento')) {
                  rowClass = 'seguimento';
              }
  
              if (rowClass) {
                  $(this).find('th:eq(0), td:eq(0)').text(rowClass);
              }
  
              $(this).find('th, td').each(function () {
                  // Verifica se a célula tem o atributo 'realValue'
                  const realValue = $(this).attr('realValue');
                  if (realValue !== undefined) {
                      // Usa o valor do atributo 'realValue' se existir
                      currentRow.push(realValue.trim());
                  } else {
                      // Caso contrário, usa o texto interno da célula
                      currentRow.push($(this).text().trim());
                  }
              });
  
              if (currentRow.length > 0) {
                  rows.push(currentRow);
              }
          });
  
          return rows;
      }
  
  
      // Exportar para PDF
      function exportTableToPDF(filename) {
          const rows = fetchHTMLTableData();
  
          var { jsPDF } = window.jspdf;
          var doc = new jsPDF('p', 'pt', 'a4');
          doc.autoTable({
              head: [rows[0]],
              body: rows.slice(1),
              styles: {
      halign: 'center',
      valign: 'middle',
      fontSize: 6
  }
          });
  
          doc.save(filename);
      }
  
  
      //exclusivo para o csv
      function copiarETrocarValoresNaTabela() {
          // Clona a tabela original
          const tabelaOriginal = document.querySelector('.waffle');
          const tabelaClone = tabelaOriginal.cloneNode(true);
  
          // Substitui o innerHTML nas células clonadas
          const rows = tabelaClone.querySelectorAll('tr');
  
          rows.forEach(row => {
              const cells = row.querySelectorAll('td[realValue]');
  
              cells.forEach(cell => {
                  cell.innerHTML = cell.getAttribute('realValue');
              });
  
              // Aqui verificamos as classes da ROW
              const classList = row.className || '';
              let rowClass = '';
  
              if (classList.includes('imovel')) {
                  rowClass = 'imovel';
              } else if (classList.includes('auto')) {
                  rowClass = 'auto';
              } else if (classList.includes('seguimento')) {
                  rowClass = 'seguimento';
              }
  
              if (rowClass) {
                  // Adiciona rowClass como texto na terceira célula (índice 2) se existir
                  if (row.cells.length >= 3) {
                      row.cells[2].innerText = rowClass;
                  }
              }
  
              // Remove a primeira e segunda célula de cada linha
              if (row.children.length > 1) {
                  row.removeChild(row.children[0]); // Remove a primeira célula
              }
              if (row.children.length > 1) {
                  row.removeChild(row.children[0]); // Remove a segunda célula (agora a nova primeira)
              }
          });
  
          return tabelaClone;
      }
  
  
  
  
      //Exportar para EXCELL
      document.getElementById('exportButton').addEventListener('click', function () {
          // Função que carrega os dados da tabela
          const rows = fetchHTMLTableData().map(row => {
              return row.map(cell => {
                  // Adiciona uma quebra de linha e um espaço antes do '+' e um espaço após
                  return cell.replace(/\+/g, '\n +');
              });
          });
  
          var wb = XLSX.utils.book_new(); // Cria um novo livro do Excel
          var ws = XLSX.utils.aoa_to_sheet(rows); // Converte o array de arrays (rows) em uma planilha
  
          // Função para calcular o número de quebras de linha
          const getBreaksCount = (cell) => (cell.match(/\n/g) || []).length;
  
          // Ajustar a altura das linhas baseado no número de quebras de linha
          ws['!rows'] = rows.map(row => {
              let maxBreaks = Math.max(...row.map(cell => getBreaksCount(cell))); // Conta as quebras de linha em cada célula da linha
              return { hpt: 15 + maxBreaks * 15 }; // Altura padrão de 15pt, +15pt por cada quebra de linha
          });
  
          // Habilitar a quebra de linha (wrap text) nas células
          Object.keys(ws).forEach(key => {
              if (key[0] !== '!') {
                  ws[key].s = { alignment: { wrapText: true } }; // Ativa wrapText
              }
          });
  
          XLSX.utils.book_append_sheet(wb, ws, "Sheet JS"); // Adiciona a planilha ao livro do Excel
          XLSX.writeFile(wb, 'tabela_contemplabens.xlsx'); // Baixa o arquivo Excel
      });
  
  
  
      // Função para exportar a tabela como CSV
      function downloadCSV() {
          const tabelaClone = copiarETrocarValoresNaTabela(); // Usa a cópia da tabela
  
          let csvContent = "";
          const rows = tabelaClone.querySelectorAll('tr');
  
          rows.forEach((row, rowIndex) => {
              const cols = row.querySelectorAll('td, th');
              const rowContent = [];
  
              cols.forEach((col) => {
                  let cellText = col.innerText;
  
                  // Envolver o texto da célula com aspas duplas se contiver quebra de linha ou vírgula
                  if (cellText.includes(',') || cellText.includes('\n')) {
                      cellText = `"${cellText.replace(/"/g, '""')}"`;
                  }
  
                  rowContent.push(cellText);
              });
  
              csvContent += rowContent.join(",") + "\n";
          });
  
          // Criar um blob e fazer o download do arquivo CSV
          const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
          const link = document.createElement("a");
  
          const url = URL.createObjectURL(blob);
          link.setAttribute("href", url);
          link.setAttribute("download", "tabela.csv");
          link.style.visibility = 'hidden';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
      }
  
  
      document.getElementById('download-csv').addEventListener('click', downloadCSV);
      document.getElementById('exportPdfButton').addEventListener('click', function () {
          exportTableToPDF('tabela_contemplabens.pdf');
      });
}
