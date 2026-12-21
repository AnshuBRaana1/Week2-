let browser = "Chrome";
function checkBrowserVersion(callback) {
  console.log("Checking browser version...");
  setTimeout(function() {
    callback(browser);
  }, 2000);
}

  function displayBrowserVersion(version) {
  console.log("Browser version:", version);
}
checkBrowserVersion(displayBrowserVersion);
