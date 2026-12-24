// Each color has a darker version that stays readable on the light theme.
export function ratingColor(rating) {
    if (rating < 1200) return "light-dark(#6b6b6b, #bbbbbb)";
    if (rating < 1400) return "light-dark(#008000, #6ee96e)";
    if (rating < 1600) return "light-dark(#00807a, #6ecaac)";
    if (rating < 1900) return "light-dark(#0000ff, #9eb1ff)";
    if (rating < 2100) return "light-dark(#aa00aa, #e97ee9)";
    if (rating < 2400) return "light-dark(#b85000, #e9ac50)";
    if (rating < 2600) return "light-dark(#e60000, #e96e6e)";
    if (rating < 3000) return "light-dark(#c40000, #ff3333)";
    if (rating >= 3000) return "light-dark(#8b0000, #b22323)";
    return "light-dark(#aa00aa, #e97ee9)";
  }
