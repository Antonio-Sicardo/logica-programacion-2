const tempperature = +prompt("Ingrese una temperatura")

while(tempperature<-273){
    tempperature = +prompt(`
        ERROR: No puede escribir temperaturas
        inferiores a -273 °C 
        (investigar CERO ABSOLUTO).
        
        Por favor ingrese otra temperatura:

        `);
}

const tempCent = tempperature ;
const tempFrht = tempCent*1.8 +32 ;
const tempKlvn = tempCent + 273.15 ;
const tempRnkn = tempFrht + 459.67 ;

const sectionTemperatures = document.getElementById("Results");

const listTemp =`
<p> Unidad de temperatura [Unidad] </p>
        <ul>
            <li> Grados <em>Centígrados</em>: ${tempCent} [<strong>°C</strong>] </li>
            <li> Grados <em>Fahrenheit</em>: ${tempFrht} [<strong>°F</strong>] </li>
            <li> Grados <em>Kelvin</em>: ${tempKlvn} [<strong>K</strong>] </li>
            <li> Grados <em>Rankine</em>: ${tempRnkn} [<strong>R</strong>] </li>
        </ul>
`;

sectionTemperatures.insertAdjacentHTML("beforeend",listTemp);