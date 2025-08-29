const express = require("express");
const app = express();
app.use(express.json());

const FULL_NAME = "samarth_kumar";      
const DOB = "01122003";            
const EMAIL = "samarthkumar024@gmail.com";
const ROLL = "22BBS0018";

const isDigits = (s) => /^[0-9]+$/.test(s);
const isAlpha = (s) => /^[A-Za-z]+$/.test(s);

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body?.data;
    if (!Array.isArray(data)) {
      return res.status(200).json({
        is_success: false,
        user_id: `${FULL_NAME}_${DOB}`,
        email: EMAIL,
        roll_number: ROLL,
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: "0",
        concat_string: ""
      });
    }

    const odd_numbers = [];
    const even_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sum = 0n;

    const letters = [];

    for (const raw of data) {
      const s = String(raw);

      for (const ch of s) {
        if (/[A-Za-z]/.test(ch)) letters.push(ch);
      }

      if (isDigits(s)) {
        const n = BigInt(s);
        sum += n;
        if (n % 2n === 0n) {
          even_numbers.push(s);
        } else {
          odd_numbers.push(s);
        }
      } else if (isAlpha(s)) {
        alphabets.push(s.toUpperCase());
      } else {
        special_characters.push(s);
      }
    }

    letters.reverse();
    const concat_string = letters
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    return res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });
  } catch (err) {
    return res.status(200).json({
      is_success: false,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL,
      odd_numbers: [],
      even_numbers: [],
      alphabets: [],
      special_characters: [],
      sum: "0",
      concat_string: ""
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
