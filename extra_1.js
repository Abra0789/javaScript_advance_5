//ei project ta muloto undercover mode er jonno ekta simple UI create kora, jekhane user type input diye undercover mode on/off korte parbe. Undercover mode on thakle sensitive information hide thakbe, ar off thakle sob information dekhabe. Ei code snippet e process.env theke user type check kore undercover mode on/off kora hocche, ar UI update kora hocche tarpor.

// ei project use profile lock er moto ekta concept ke simulate korar jonno, jekhane user type onujayi UI te different information show kora hocche. Undercover mode on thakle sensitive information hide thakbe, ar off thakle sob information dekhabe. Ei code snippet e process.env theke user type check kore undercover mode on/off kora hocche, ar UI update kora hocche tarpor.
// SIMULATED ENV

let process = {
  env: {
    USER_TYPE: "", // start empty
    CLAUDE_CODE_UNDERCOVER: "1"
  }
};


// HELPER FUNCTIONS

function isEnvTruthy(value)
// ei function ta check korbe je value "1" or "true" kina, jodi hoy tahole true return korbe, na hole false return korbe. Ei function ta use kora hocche undercover mode er jonno environment variable check korar jonno.
 {
  return value === "1" || value === "true";
}

function getRepoClassCached()
// ei function ta ekta cache mechanism implement kore, jekhane repo class er value ke cache kora hocche, jate bar bar calculate na korte hoy. Ei function ta return korbe "external" or "internal" based on some logic, ekhane simply "external" return kora hocche for demonstration.
//repo hocche ekta concept jeta use kora hoye thake software development e, jekhane codebase ke different repositories te organize kora hoye thake. "external" repo mane holo je codebase ta public access er jonno available, ar "internal" repo mane holo je codebase ta company er internal use er jonno available. Ei function ta use kora hocche undercover mode er jonno repo class check korar jonno, jate undercover mode on/off decide kora jay.
{
  return "external"; // change to "internal" to test
}

function isUndercover()
// ei function ta check korbe je undercover mode active kina, jodi USER_TYPE "ant" hoy and CLAUDE_CODE_UNDERCOVER environment variable truthy hoy, tahole undercover mode active hobe. Ar jodi USER_TYPE "ant" hoy but repo class "internal" na hoy, taholeo undercover mode active hobe. Onno sob khetre undercover mode off thakbe.
{
  if (process.env.USER_TYPE === 'ant') {
    if (isEnvTruthy(process.env.CLAUDE_CODE_UNDERCOVER)) {
      return true;
    }
    return getRepoClassCached() !== 'internal';
  }
  return false;
}

function getUndercoverInstructions()
// ei function ta undercover mode active thakle ekta instruction string return korbe, jekhane user ke bola hobe je undercover mode active ache and critical information hide ache. Ei function ta use kora hocche UI te undercover mode er instructions show korar jonno.
{
  if (process.env.USER_TYPE === 'ant') {
    return `# UNDERCOVER MODE - CRITICAL`;
  }
}


// UPDATE UI FUNCTION

function updateUI() 
// ei function ta UI update korar jonno use kora hocche, jekhane undercover mode active kina check kore UI te status show kora hocche, ar card element e undercover mode er instructions show kora hocche. Ar card er background color and border color change kora hocche undercover mode on/off onujayi.
{
  const statusElm = document.getElementById("statusElm");
  const card = document.getElementById("card");

  if (isUndercover())
    // ei condition ta check korbe je undercover mode active kina, jodi active hoy tahole UI te undercover mode er status show kora hobe, ar card element e undercover mode er instructions show kora hobe, ar card er background color and border color change kora hobe. Ar jodi undercover mode off thake, tahole UI te normal mode er status show kora hobe, ar card element e normal mode er information show kora hobe, ar card er background color and border color change kora hobe.
    
    {
    statusElm.textContent = "🔒 Undercover Mode Active";
    card.innerHTML = `
      <h3>Secure Mode</h3>
      <p>All internal information is hidden.</p>
      <p>${getUndercoverInstructions()}</p>
    `;
    card.style.background = "#1e293b";
    card.style.borderLeft = "5px solid #22c55e";
  } else {
    statusElm.textContent = "🌐 Normal Mode";
    card.innerHTML = `
      <h3>Public Mode</h3>
      <p>No restrictions applied.</p>
    `;
    card.style.background = "#1e293b";
    card.style.borderLeft = "5px solid #ef4444";
  }
}


// BUTTON EVENT

document.getElementById("setUserBtn").addEventListener("click", () => {
  const userType = document.getElementById("userTypeInput").value.trim();
  process.env.USER_TYPE = userType;
  updateUI();
});

// Initialize UI
updateUI();