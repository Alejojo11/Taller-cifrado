// routes/utils/cipher.js

// Diccionario de cifrado
const cipherMap = {
  "A": "1B", "B": "1A", "C": "2D", "D": "2C",
  "E": "3F", "F": "3E", "G": "4H", "H": "4G",
  "I": "5J", "J": "5I", "K": "6L", "L": "6K",
  "M": "7N", "N": "7M", "O": "8P", "P": "8O",
  "Q": "9R", "R": "9Q", "S": "10T", "T": "10S",
  "U": "11V", "V": "11U", "W": "12X", "X": "12W",
  "Y": "13Z", "Z": "13Y",
};

// Función para cifrar
function encrypt(text) {
  return text
    .toUpperCase()
    .split("")
    .map(char => cipherMap[char] || char) // Si no está en el mapa, lo deja igual
    .join("");
}

// Función para descifrar
function decrypt(text) {
  // Crear un diccionario inverso automáticamente
  const reverseMap = Object.fromEntries(
    Object.entries(cipherMap).map(([k, v]) => [v, k])
  );

  let result = text;
  for (let [code, letter] of Object.entries(reverseMap)) {
    result = result.split(code).join(letter);
  }
  return result;
}

module.exports = { encrypt, decrypt };
