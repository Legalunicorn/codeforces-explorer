// Each color has a darker version that stays readable on the light theme.
export function ratingColor(rating) {
    if (rating < 1200) return "light-dark(#6b6b6b, #bbbbbb)";
    if (rating < 1400) return "light-dark(#218358, #6ee96e)";
    if (rating < 1600) return "light-dark(#0b7d74, #6ecaac)";
    if (rating < 1900) return "light-dark(#3a5bc7, #9eb1ff)";
    if (rating < 2100) return "light-dark(#953ea3, #e97ee9)";
    if (rating < 2400) return "light-dark(#a85a00, #e9ac50)";
    if (rating < 2600) return "light-dark(#d63c40, #e96e6e)";
    if (rating < 3000) return "light-dark(#c40000, #ff3333)";
    if (rating >= 3000) return "light-dark(#8b0000, #b22323)";
    return "light-dark(#953ea3, #e97ee9)";
  }
