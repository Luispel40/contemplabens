export function initializeRowDetails() {
  $(document).ready(function () {
              $(document).on('click', '.waffle tr', function (e) {
                  if ($(e.target).is('td:nth-child(2)') || $(e.target).is('input[type="checkbox"]')) {
                      return;
                  }
  
                  const linhaClonada = $(this).clone();
                  const cabeca = $('.waffle tr:nth-child(1)').clone();
  
                  const parcelasText = linhaClonada.find('td:eq(6)').text();
                  const prazoText = linhaClonada.find('td:eq(5)').text();
                  const entradaText = linhaClonada.find('td:eq(4)').text();
  
                  const parcelasValue = parseCurrency(parcelasText);
                  const prazoValue = parseInt(prazoText);
                  const entradaValue = parseCurrency(entradaText);
  
                  const ParcelasTotal = (parcelasValue * prazoValue).toFixed(2);
                  const totalValue = ((parcelasValue * prazoValue) + entradaValue).toFixed(2);
                  const formattedTotalValue = parseFloat(totalValue).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                  const formattedParcelasTotal = parseFloat(ParcelasTotal).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  
                  if ($(this).attr("data-value") === "11") {
  
                      var multiplicadores = [];
                      var valoresMultiplicados = [];
                      var valorTotalMultiplicadores = {};
                      var valorTotalParcelas = {};
  
                      console.log(parcelasText);
  
                      const newCount = parcelasText.split('+').join('>');
                      const newCount2 = newCount.split('x').join('>');
                      const results = newCount2.split('>');
  
  
  
                      console.log("Multiplicadores:", results);
  
                      let array1 = [];
                      let array2 = [prazoText];
  
  
                      for (let i = 0; i < results.length; i++) {
                          if (i % 2 === 0) {
                              array1.push(results[i]);
                          } else {
                              array2.push(results[i]);
                          }
                      }
  
                      console.log("Array 1:", array1);
                      console.log("Array 2:", array2);
  
                      function convertToNumber(str) {
                          return parseFloat(str.replace(/\./g, '').replace(',', '.'));
                      }
  
                      let convertedArray1 = array1.map(convertToNumber);
                      let convertedArray2 = array2.map(Number);
  
                      let formattedArray1 = convertedArray1.map(formatNumber);
  
                      let resultArray = [];
  
                      let minLength = Math.min(convertedArray1.length, convertedArray2.length);
  
                      for (let i = 0; i < minLength; i++) {
                          resultArray.push(convertedArray1[i] * convertedArray2[i]);
                      }
  
                      console.log("Array de Resultados:", resultArray);
  
                      let total = resultArray.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
                      let PrazoTotal = convertedArray2.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
  
                      function formatNumber(value) {
                          return new Intl.NumberFormat('de-DE', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2
                          }).format(value);
                      }
  
                      let formattedTotal = formatNumber(total);
                      console.log("Valor Total Formatado:", formattedTotal);
                      console.log("Total de parcelas:", PrazoTotal);
  
  
                      cabeca.find('td:eq(7)').after('<td>Saldo Devedor</td>');
                      linhaClonada.find('td:eq(0)').css('display', 'none');
                      linhaClonada.find('td:eq(5)').html(PrazoTotal);
                      linhaClonada.find('td:eq(6)').html(`${prazoText}x${parcelasText}`);
                      cabeca.find('td:eq(0)').css('display', 'none');
                      cabeca.find('td:eq(1)').html('Seguimento');
  
                      linhaClonada.find('td:eq(7)').after(`<td>${formattedTotal} </td>`);
  
  
                      const novaTabela = $('<table>').append(cabeca).append(linhaClonada);
                      $('.modal-content').empty().append('<center><p><strong>Informações completas desta cota</strong><br>as parcelas detalhadas desta cota irão aparecer uma abaixo da outra nesta tabela detalhada.</p></center>').append('<button id="shareButton">Compartilhar</button>').append(novaTabela);
  
                      $('.modal').show();
  
                      $('#shareButton').on('click', function () {
                          const modalContentHtml = $('.modal-content').html();
                          const encodedHtml = encodeURIComponent(modalContentHtml);
                          //const shareLink = `./share.html?content=${encodedHtml}`;
                          const shareLink = `./share/?content=${encodedHtml}`;
                          window.open(shareLink, '_blank');
                      });
                  } else {
                      linhaClonada.find('td:eq(7)').after(`<td>${formattedParcelasTotal} </td>`);
  
                      cabeca.find('td:eq(7)').after('<td>Saldo Devedor</td>');
                      linhaClonada.find('td:eq(0)').css('display', 'none');
                      cabeca.find('td:eq(0)').css('display', 'none');
                      cabeca.find('td:eq(1)').html('Seguimento');
  
                      const novaTabela = $('<table>').append(cabeca).append(linhaClonada);
                      $('.modal-content').empty().append('<center><p><strong>Informações completas desta cota</strong><br>as parcelas detalhadas desta cota irão aparecer uma abaixo da outra nesta tabela detalhada.</p></center>').append('<button id="shareButton">Compartilhar</button>').append(novaTabela);
  
                      $('.modal').show();
  
                      $('#shareButton').on('click', function () {
                          const modalContentHtml = $('.modal-content').html();
                          const encodedHtml = encodeURIComponent(modalContentHtml);
                          //const shareLink = `./share.html?content=${encodedHtml}`;
                          const shareLink = `./share?content=${encodedHtml}`;
                          window.open(shareLink, '_blank');
                      });
                  }
              });
  
              $('.modal').on('click', function (e) {
                  if (e.target === this) {
                      $(this).hide();
                      $('.modal-content').html('');
                  }
              });
  
              function parseCurrency(value) {
                  return parseFloat(value.replace(/\./g, '').replace(',', '.'));
              }
  
  
              function formatCurrency(value) {
                  return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              }
  
  
          });
}
