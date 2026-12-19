export function initializeCalculator() {
  
          const button = document.querySelector(".action")
          const buttonClose = document.querySelector(".btn-close")
          const table = document.querySelector(".waffle")
          const res = document.querySelector('#res')
          const modal = document.querySelector("dialog")
          var checks = document.querySelectorAll(".checkbox")
          var checksMark = $("input[type=checkbox]:checked")
          const secondCells = document.querySelectorAll("td:nth-child(2)")
          const secondCell = secondCells.innerHTML;
  
  
          var adminNew = [];
          var checksGuard = [];
          var creditoEnd;
          var entradaEnd;
          var totalEnd;
          var parcelasEnd;
          var valorDevedorEnd;
          let parcelasSomadas;
  
          $("#searchInput").on("keyup", function () {
              const searchTerm = $(this).val().toLowerCase().trim();
  
              $(".waffle tr").each(function () {
                  const rowClasses = $(this).attr("class");
                  $(this).toggle(rowClasses && rowClasses.toLowerCase().includes(searchTerm));
              });
          });
  
          $("#searchInputMin").on("keyup", function () {
              const searchTerm = $(this).val().toLowerCase().trim();
  
              $(".waffle tr").each(function () {
                  const rowClasses = $(this).attr("class");
                  $(this).toggle(rowClasses && rowClasses.toLowerCase().includes(searchTerm));
              });
          });
  
          $("#searchInputMax").on("keyup", function () {
              const searchTerm = $(this).val().toLowerCase().trim();
  
              $(".waffle tr").each(function () {
                  const rowClasses = $(this).attr("class");
                  $(this).toggle(rowClasses && rowClasses.toLowerCase().includes(searchTerm));
              });
          });
  
  
          //botão para desmarcar os checks
          document.getElementById('deselectAll').onclick = function () {
              const actionSpecialButtons = document.querySelector(".action-special-buttons");
              var checkboxes = document.querySelectorAll("input[type=checkbox]");
              checkboxes.forEach(function (checkbox) {
                  checkbox.checked = false;
                  $("tr").removeClass("disableClick");
                  actionSpecialButtons.style.display = "none";
              });
          };
  
          function parseCurrency(value) {
              if (typeof value === 'string' && value.trim() !== '') {
                  return parseFloat(value.replace(/\./g, '').replace(',', '.')) || 0;
              }
              return 0;
          }
  
          function formatNumber(value) {
              return new Intl.NumberFormat('pt-BR', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
              }).format(value);
          }
  
          function formatInteger(value) {
              return Math.round(value).toString();
          }
  
          button.onclick = function () {
  
              var aData = [];
              var checks = $("input[type=checkbox]:checked");
              var formattedTotal11;
              $("#result").html(`selecione um valor`);
              $(".entrada").html(``);
  
              $("tr").each(function () {
                  var obj = {};
                  var currentRow = $(this);
                  var Tipo = currentRow[0].classList[1];
                  var ADM = currentRow.find("td:eq(2)").html();
                  var Credito = currentRow.find("td:eq(3)").html();
                  var Entrada = currentRow.find("td:eq(4)").html();
                  var Prazo = currentRow.find("td:eq(5)").html();
                  var Parcelas = currentRow.find("td:eq(6)").html();
                  var Cod = currentRow.find("td:eq(7)").html();
                  var Vencimentos = currentRow.find("td:eq(8)").html();
  
                  if (currentRow.attr("data-value") === "11") {
                      if (currentRow.find(".checkbox").is(":checked")) {
                          var multiplicadores = [];
                          var valoresMultiplicados = [];
                          var valorTotalMultiplicadores = {};
                          var valorTotalParcelas = {};
  
                          let newCount = Parcelas.split('+').join('>');
                          let newCount2 = newCount.split('x').join('>');
                          let results = newCount2.split('>');
  
                          let array1 = [];
                          let array2 = [Prazo];
  
                          for (let i = 0; i < results.length; i++) {
                              if (i % 2 === 0) {
                                  array1.push(results[i].trim());
                              } else {
                                  array2.push(results[i].trim());
                              }
                          }
  
                          array2 = array2.map(parseCurrency);
  
                          let newArray = [array2[0]];
  
                          for (let i = 1; i < array2.length; i++) {
                              newArray.push(newArray[i - 1] + array2[i]);
                          }
  
                          let novoArrayParcelas = [];
                          for (let i = 0; i < array1.length - 1; i++) {
                              let diff = parseCurrency(array1[i]) - parseCurrency(array1[i + 1]);
                              novoArrayParcelas.push(diff);
                          }
  
                          novoArrayParcelas.push(parseCurrency(array1[array1.length - 1]));
  
                          let formattedNovoArrayParcelas = novoArrayParcelas.map(formatNumber);
  
                          let firstPush = true;
                          for (let i = 0; i < newArray.length && i < formattedNovoArrayParcelas.length; i++) {
                              if (firstPush) {
                                  aData.push({
                                      Tipo: Tipo,
                                      ADM: ADM,
                                      Credito: formatNumber(parseCurrency(Credito)),
                                      Entrada: formatNumber(parseCurrency(Entrada)),
                                      Prazo: formatInteger(newArray[i]),
                                      Parcelas: formattedNovoArrayParcelas[i],
                                      Cod: Cod,
                                      Vencimentos: Vencimentos
                                  });
                                  firstPush = false;
                              } else {
                                  aData.push({
                                      Tipo: "",
                                      ADM: "",
                                      Credito: "",
                                      Entrada: "",
                                      Prazo: formatInteger(newArray[i]),
                                      Parcelas: formattedNovoArrayParcelas[i],
                                      Cod: "",
                                      Vencimentos: ""
                                  });
                              }
                          }
                      }
                  } else {
                      obj.Tipo = Tipo;
                      obj.ADM = ADM;
                      obj.Credito = formatNumber(parseCurrency(Credito));
                      obj.Entrada = formatNumber(parseCurrency(Entrada));
                      obj.Prazo = formatInteger(Prazo);
                      obj.Parcelas = formatNumber(parseCurrency(Parcelas));
                      obj.Cod = Cod;
                      obj.Vencimentos = Vencimentos;
                  }
  
                  if (currentRow.find(".checkbox").is(":checked")) {
                      if (parseInt(obj.Prazo) > 0) {
                          aData.push(obj);
  
  
                      }
                  }
  
                  console.log(`Esse é o aData ${JSON.stringify(aData, null, 2)}`);
              });
  
              var somaParcelas = aData.reduce(function (acc, obj) {
                  return acc + parseCurrency(obj.Parcelas);
              }, 0);
  
              var totalCredito = aData.reduce(function (acc, obj) {
                  return acc + parseCurrency(obj.Credito);
              }, 0);
  
              var totalEntrada = aData.reduce(function (acc, obj) {
                  return acc + parseCurrency(obj.Entrada);
              }, 0);
  
              var totalParcelasMultiplicadas = aData.reduce(function (acc, obj) {
                  var parcela = parseCurrency(obj.Parcelas);
                  var prazo = parseInt(obj.Prazo);
                  return acc + (parcela * prazo);
              }, 0);
  
              var totalParcelas = aData.reduce(function (acc, obj) {
                  return acc + parseCurrency(obj.Parcelas);
              }, 0);
  
              var totalFinal = totalParcelasMultiplicadas + totalEntrada + (formattedTotal11 || 0);
  
              var formattedCredito = totalCredito.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              var formattedEntrada = totalEntrada.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              var formattedTotal = totalFinal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              var formattedParcelas = totalParcelas.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              var valorDevedor = totalParcelasMultiplicadas.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  
              creditoEnd = formattedCredito;
              entradaEnd = formattedEntrada;
              totalEnd = formattedTotal;
              parcelasEnd = formattedParcelas;
              parcelasSomadas = somaParcelas.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              valorDevedorEnd = valorDevedor;
  
              $('.percentInput').on('click', function () {
                  var inputValueNotFormatted = parseFloat($(this).val());
                  var inputValue = inputValueNotFormatted / 100;
  
                  var creditoEndNumber = parseCurrency(creditoEnd);
                  var entradaEndNumber = parseCurrency(entradaEnd);
                  var valorComissao = inputValue * creditoEndNumber;
  
                  var formattedComissao = valorComissao.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  
                  var comissaoAdicionada = valorComissao + entradaEndNumber;
                  var formattedComissaoAdicionada = comissaoAdicionada.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  
                  $("#result").html(`${formattedComissao} R$ → ${inputValueNotFormatted}%`);
                  $(".entrada").html(`${formattedComissaoAdicionada}`);
              });
  
              modal.showModal();
  
              // Seleciona todas as linhas com checkboxes marcados
              const checkedRows = Array.from(document.querySelectorAll("input[type=checkbox]:checked")).map(checkbox => {
                  return checkbox.closest('tr'); // Assume que o checkbox está dentro de uma <tr>
              });
  
              const formattedContent = checkedRows.map(row => {
                  // Seleciona as células das colunas desejadas
                  const tds = row.querySelectorAll('td');
                  const credito = tds[3].innerText.trim(); // Ajuste o índice conforme necessário
                  const entrada = tds[4].innerText.trim();
                  //const parcelas = tds[4].innerText.trim();
                  const prazo = tds[5].innerText.trim();
                  const outrasParcelas = tds[6].innerText.trim();
  
                  return `<p><strong>Crédito: </strong> ${credito}</p>`;
                  //return `<p><strong>Crédito</strong> ${credito}: <strong>Entrada:</strong> ${entrada} + ${prazo}x de ${outrasParcelas}</p>`; // formatação antiga
              }).join('');
  
  
  
              var prazos = aData.map(obj => parseInt(obj.Prazo) || 0);
              var parcelas = aData.map(obj => parseCurrency(obj.Parcelas) || 0);
              var prazosDistintos = [...new Set(prazos)];
              var parcelasDistintas = [...new Set(parcelas)];
              var menorPrazo = Math.min(...prazos);
              var maiorPrazo = Math.max(...prazos);
              var prazoRestante = maiorPrazo - menorPrazo;
              var objMenorPrazo = aData.find(obj => parseInt(obj.Prazo) === menorPrazo);
              var objMaiorPrazo = aData.find(obj => parseInt(obj.Prazo) === maiorPrazo);
  
              let linhas = aData.map(function (obj) {
                  return {
                      prazo: parseInt(obj.Prazo) || 0,
                      parcelas: parseCurrency(obj.Parcelas) || 0
                  };
              });
  
              // Excluir itens com prazo igual a 0
              linhas = linhas.filter(linha => linha.prazo > 0);
  
              console.log("Linhas antes de ordenar:", linhas);
  
              linhas.sort((a, b) => a.prazo - b.prazo);
  
              console.log("Linhas depois de ordenar:", linhas);
  
              let resultado = [];
              let total = 0;
  
              while (linhas.length > 1) {
                  let primeiraConta = linhas[0].prazo;
                  let somaParcelas = linhas.reduce((acc, linha) => acc + linha.parcelas, 0);
                  total += somaParcelas * primeiraConta;
  
                  resultado.push(`${formatInteger(primeiraConta)}x ${formatNumber(somaParcelas)}`);
  
                  linhas = linhas.filter(linha => linha.prazo !== primeiraConta);
  
                  linhas.forEach(linha => linha.prazo -= primeiraConta);
              }
  
              if (linhas.length === 1) {
                  total += linhas[0].parcelas * linhas[0].prazo;
                  resultado.push(`${formatInteger(linhas[0].prazo)}x ${formatNumber(linhas[0].parcelas)}<br>`);
              }
  
  
              let resultadoFormatado = resultado.filter(r => r !== 'NaNx 0,00<br>').join('<br>+');
  
              $('#valor-total').text(`Valor Total: ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
  
              if (aData.length == 1) {
                  res.innerHTML = `
  <p><strong>Administradora: </strong> ${aData[0].ADM}<p/>
  <p><strong>Categoria: </strong> ${aData[0].Tipo}</p>
  <p><strong><p>Crédito: </strong> ${creditoEnd}<br></p>
  <p><strong>Entrada:</strong> <span class="entrada"> ${entradaEnd}</span></p>
  
  <p><strong>Parcelas:</p>
      <p> </strong>${resultadoFormatado}</p><br> 
  
  <p><strong>Saldo Devedor:</strong> ${valorDevedorEnd} </p><br><br>
  <p><strong>Você selecionou: </strong> ${checkedRows.length} carta(s).</p>
  ${formattedContent}`;
              } else if (aData.length > 1) {
                  var parcelaMenor = parseCurrency(objMenorPrazo.Parcelas) || 0;
                  var parcelaSubtraida = (somaParcelas - parcelaMenor);
  
                  res.innerHTML = `
  <p><strong>Administradora: </strong> ${aData[0].ADM}</p>
  <p><strong>Categoria: </strong> ${aData[0].Tipo}</p>
  <p><strong><p>Crédito: </strong> ${creditoEnd}</p>
  <p><strong>Entrada: </strong> <span class="entrada"> ${entradaEnd}</p></span>
  
  <p><strong>Parcelas:</p>
      <p> </strong>${resultadoFormatado}</p><br> 
  
  <p><strong>Saldo Devedor: </strong> ${valorDevedorEnd}</p><br><br>
  <p><strong>Você selecionou: </strong> ${checkedRows.length} carta(s)</p>
  ${formattedContent}`;
              }
  
              $('#valor-total').text(`Valor Total: ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
  
  
              $("#descer").click(function () {
                  $('html, body').animate({
                      scrollTop: $("#descerAncora").offset().top
                  }, 2000);
              });
  
              $("#voltar").click(function () {
                  $('html, body').animate({
                      scrollTop: $("#voltarAncora").offset().top
                  }, 2000);
              });
          };
  
          //botão para fechar a janela de soma
          buttonClose.onclick = function () {
              res.innerHTML = ''
              modal.close()
              var aData = '';
          }
  
          $("#create_pdf").click(function () {
  
              var pdf = new jsPDF();
              var minhaData = new Date()
  
              pdf.fromHTML($('dialog').get(0), 20, 20, {
                  'width': 500
              });
              pdf.save(`cotas_somadas_${minhaData}.pdf`);
          });
  
  
          $("#handleCopyResClick").click(function () {
              iziToast.show({
                  title: 'Copiado',
                  message: 'para a área de transferencia!'
              });
              var copiedText = res.innerText.replace(/:\n/g, ': ').replace(/\n\n/g, "\n").replace(/\n\n/g, "\n");
              navigator.clipboard.writeText(copiedText)
              alert("Copiado para área de transferencia!")
          })
  
          $('#copyAndShare').click(function () {
              var htmlContent = $('#valorCotas').html();
  
              var text = htmlContent
                  .replace(/<br\s*\/?>/gi, "\n")
                  .replace(/<\/p>/gi, "\n\n")
                  .replace(/<\/div>/gi, "\n\n")
                  .replace(/<[^>]+>/g, "")
                  .replace(/^\s+/gm, "")
                  .replace(/(\n\s+)/g, "\n")
                  .trim();
  
              var lines = text.split("\n");
              if (lines.length > 1) {
                  lines.splice(1, 0, "");
              }
  
              if (lines.length > 5) {
                  lines.splice(6, 0, "");
              }
              text = lines.join("\n");
              text = text.replace(/\nSaldo/, "\n\nSaldo").replace(/\nVocê/, "\n\nVocê").replace(/Junção de cotas/, "*Junção de cotas*");
  
              var tempTextarea = document.createElement('textarea');
              tempTextarea.style.position = 'absolute';
              tempTextarea.style.left = '-9999px';
              tempTextarea.style.whiteSpace = 'pre-wrap';
              tempTextarea.value = text;
              document.body.appendChild(tempTextarea);
              tempTextarea.select();
              document.execCommand('copy');
              document.body.removeChild(tempTextarea);
  
              var whatsappUrl = 'https://wa.me/?text=' + encodeURIComponent(text);
              window.open((whatsappUrl), '_blank');
          });
}
