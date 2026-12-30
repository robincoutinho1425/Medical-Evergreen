import { pharmacy, formatStatus } from '../data/pharmacy';

export default function Licence() {
  return (
    <div className="bg-light-primary py-section px-gutter-md md:px-gutter-lg">
      <div className="flex flex-col mx-auto max-w-7xl gap-gutter-lg">
        <div>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary">
            Drug Licence Details
          </h1>
          <p className="font-body text-body-md text-light-on-primary-container max-w-prose">
            Registered pharmacy licences held by {pharmacy.name}.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left border-collapse">
              <thead className="border-b bg-light-primary-container border-light-outline-variant">
                <tr>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-primary-container">
                    Licence Number
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-primary-container">
                    Holder
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-primary-container">
                    Type
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-primary-container">
                    Issue Date
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-primary-container">
                    Valid Until
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-primary-container">
                    Status
                  </th>
                </tr>
              </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {pharmacy.licences.map((licence, index) => (
                <tr
                  key={index}
                >
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-primary-container">
                    {licence.number}
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-primary-container">
                    {licence.holder}
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-primary-container">
                    {licence.type}
                  </td>
                  <td className="font-mono px-gutter-md py-gutter-sm text-mono-sm text-light-on-primary">
                    {licence.issueDate}
                  </td>
                  <td className="font-mono px-gutter-md py-gutter-sm text-mono-sm text-light-on-primary">
                    {licence.validUntil}
                  </td>
                  <td className="px-gutter-md py-gutter-sm">
                    <span
                      className={`inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full font-mono text-mono-sm ${
                        formatStatus(licence.validUntil) === 'Expired'
                          ? 'bg-light-error-container text-light-error'
                          : 'bg-success-container text-on-success-container'
                      }`}
                    >
                      {formatStatus(licence.validUntil)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {pharmacy.licences.length === 0 && (
          <div className="text-center border rounded bg-light-surface-container-lowest border-light-outline-variant p-gutter-xl font-body text-body-md text-light-on-surface-variant">
            No licence records on file.
          </div>
        )}
      </div>
    </div>
  );
}
