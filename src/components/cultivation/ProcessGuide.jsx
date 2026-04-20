export function ProcessGuide({ chapters }) {
  return (
    <div className="space-y-14">
      {chapters.map((chapter) => (
        <section key={chapter.id} id={chapter.id} className="scroll-mt-28 border-b border-black/5 pb-14 last:border-0">
          <h2 className="text-2xl font-semibold text-makhana-green-dark sm:text-3xl">{chapter.title}</h2>
          {chapter.paragraphs?.length ? (
            <div className="mt-4 space-y-4 text-base leading-relaxed text-institute-black/80">
              {chapter.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          ) : null}
          {chapter.lists?.length ? (
            <div className="mt-6 space-y-6">
              {chapter.lists.map((list) => (
                <div key={list.title}>
                  <h3 className="text-lg font-semibold text-institute-black">{list.title}</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-institute-black/80 sm:text-base">
                    {list.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}
        </section>
      ))}
    </div>
  )
}
