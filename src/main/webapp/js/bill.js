function calculate() {
    let price = document.getElementById("price").value;
    let quantity = document.getElementById("quantity").value;
    let discount = document.getElementById("discount").value;

    fetch("/demo/api/bill", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `price=${price}&quantity=${quantity}&discount=${discount}`
    })
        .then(response => response.json())
        .then(data => {
            document.getElementById("result").innerText =
                "Final Amount: " + data.finalAmount;
        });
}