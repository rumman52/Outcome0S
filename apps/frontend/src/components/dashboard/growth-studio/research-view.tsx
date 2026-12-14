export function ResearchView() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
      <section className="rounded-xl border bg-card p-6">
        <p className="text-sm font-medium text-emerald">Research brief</p>
        <h2 className="mt-2 text-2xl font-semibold">
          Understand the everyday essentials market
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Objective: identify a useful positioning angle for the Everyday Linen
          Set among shoppers in Dhaka.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-muted p-4">
            <h3 className="font-semibold">Audience hypothesis</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Busy shoppers may value breathable fabric and versatile styling
              over seasonal trends.
            </p>
          </div>
          <div className="rounded-lg bg-muted p-4">
            <h3 className="font-semibold">Market opportunity</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Make comfort and repeat wear tangible through product details and
              real-life styling.
            </p>
          </div>
        </div>
        <h3 className="mt-6 font-semibold">
          Competitor and pricing comparison
        </h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-96 text-left text-sm">
            <thead className="text-muted-foreground">
              <tr>
                <th className="pb-3 font-medium">Fictional brand</th>
                <th className="pb-3 font-medium">Positioning</th>
                <th className="pb-3 font-medium">Price</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="py-3">Mora Studio</td>
                <td>Everyday basics</td>
                <td>৳2,400</td>
              </tr>
              <tr className="border-t">
                <td className="py-3">Bela Living</td>
                <td>Relaxed premium</td>
                <td>৳3,200</td>
              </tr>
              <tr className="border-t">
                <td className="py-3">Dhaka Thread</td>
                <td>Versatile comfort</td>
                <td>৳2,800</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <aside className="flex flex-col gap-4">
        <section className="rounded-xl border bg-card p-5">
          <h3 className="font-semibold">Findings to investigate</h3>
          <ul className="mt-4 flex list-disc flex-col gap-3 pl-4 text-sm leading-6 text-muted-foreground">
            <li>Comfort may be a stronger differentiator than price alone.</li>
            <li>
              Fabric details could help shoppers assess value before purchase.
            </li>
            <li>Test the offer against a message focused on versatility.</li>
          </ul>
        </section>
        <section className="rounded-xl border bg-secondary/50 p-5">
          <h3 className="font-semibold">Sources & limitations</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            All brands, prices and findings are fictional examples, created for
            this workspace. No external sources were consulted. Freshness is
            unavailable and confidence is illustrative; validate with current
            market research before making decisions.
          </p>
        </section>
      </aside>
    </div>
  );
}
