function copyID(){
    const referID = document.getElementById("referID");
    referID.select()
    referID.setSelectionRange(0, 99999);

    document.execCommand("copy")

    const span = document.querySelector("span");

    span.textContent = "Text Copy 🥰🥰";
      // Optional: Clear message after 2 seconds
      setTimeout(() => {
        document.querySelector("span").innerText = "";
      }, 2000);
}