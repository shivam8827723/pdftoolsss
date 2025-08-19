document.addEventListener("DOMContentLoaded", function() {
    const conversionForm = document.getElementById("conversion-form");
    const conversionResult = document.getElementById("conversion-result");
    const fileInput = document.getElementById("file-input");

    if (conversionForm) {
        conversionForm.addEventListener("submit", function(event) {
            event.preventDefault();

            if (fileInput.files.length === 0) {
                conversionResult.innerHTML = "<p style='color: red;'>Please select a file to convert.</p>";
                return;
            }

            const file = fileInput.files[0];
            conversionResult.innerHTML = `<p>Converting ${file.name}...</p>`;

            // Simulate a conversion process (e.g., 2-second delay)
            setTimeout(function() {
                const fileName = file.name.split('.').slice(0, -1).join('.');
                const conversionType = document.title.split(" ")[2].toLowerCase();
                const convertedFileExtension = getConvertedFileExtension(conversionType);
                const convertedFileName = `${fileName}.${convertedFileExtension}`;

                conversionResult.innerHTML = `
                    <p style='color: green;'>Successfully converted ${file.name} to ${convertedFileName}!</p>
                    <a href="#" download="${convertedFileName}" class="download-link">Download ${convertedFileName}</a>
                `;
            }, 2000);
        });
    }
});

function getConvertedFileExtension(conversionType) {
    switch(conversionType) {
        case "pdf":
            return "pdf";
        case "word":
            return "docx";
        case "excel":
            return "xlsx";
        case "powerpoint":
            return "pptx";
        case "jpg":
            return "jpg";
        case "png":
            return "png";
        case "html":
            return "html";
        default:
            return "zip";
    }
}
