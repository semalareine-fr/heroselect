const characterNames = {
    char1: "Hikaru",
    char2: "Kaworu Nagisa",
    char3: "Naoya Zenin",
    char4: "Ryomen Sukuna",
    char5: "Choso",
    char6: "Maki Zenin",
    char7: "Toji Fushiguro",
    char8: "Suguru Geto",
    char9: "Satoru Gojo",
    char10: "Skull Head",
    char11: "Reigen Arataka",
    char12: "Alex",

  };
  
  function selectCharacter(id) {
    document.querySelectorAll('.character').forEach(c => c.classList.remove('selected'));
  
    const char = document.getElementById(id);
    char.classList.add('selected');
  
    document.getElementById('statusMessage').textContent =
      `You selected ${characterNames[id]}.`;
  }
  
  
  
  
  
  
  


  