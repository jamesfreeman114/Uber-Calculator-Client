export const Totals = () => {

    const totals = [
        "Gross Earnings",
        "Gas Expense",
        "Taxes",
        "Net Earnings",
        "Per Hour",
        "Per Ride"
    ]


    return (
         <section className="container">
            <h1 className="header">Totals</h1>
                <span className="my-text">
                    {totals.map((total) => (
                        <p key={total}>{total}: </p>
                    ))}
                </span>
        </section>
    )
}