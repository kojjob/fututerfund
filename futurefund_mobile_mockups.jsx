export default function FutureFundMobileMockups() {
  const phoneClass = "w-[320px] h-[680px] rounded-[38px] border border-zinc-300 bg-white shadow-2xl overflow-hidden relative";
  const screenClass = "h-full bg-zinc-50 text-zinc-900";

  const Header = ({ title, subtitle }) => (
    <div className="px-5 pt-5 pb-4 bg-white border-b border-zinc-200">
      <div className="flex items-center justify-between mb-3">
        <div className="h-1.5 w-20 rounded-full bg-zinc-900/90 mx-auto absolute left-1/2 -translate-x-1/2 top-3" />
      </div>
      <div className="flex items-start justify-between mt-4">
        <div>
          <p className="text-sm text-zinc-500">FutureFund</p>
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          {subtitle ? <p className="text-sm text-zinc-500 mt-1">{subtitle}</p> : null}
        </div>
        <div className="flex gap-2">
          <div className="w-9 h-9 rounded-full bg-emerald-100" />
        </div>
      </div>
    </div>
  );

  const BottomNav = () => (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-zinc-200 px-4 py-3">
      <div className="grid grid-cols-4 gap-2 text-center text-[11px] text-zinc-500">
        {['Home', 'Discover', 'Wallet', 'Profile'].map((item, i) => (
          <div key={item} className={`py-1 rounded-xl ${i === 0 ? 'text-emerald-700 font-medium bg-emerald-50' : ''}`}>
            <div className="w-5 h-5 rounded-md mx-auto mb-1 bg-current opacity-20" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );

  const SectionTitle = ({ children, action }) => (
    <div className="flex items-center justify-between mb-3 mt-5">
      <h3 className="text-sm font-semibold text-zinc-900">{children}</h3>
      {action ? <button className="text-xs text-emerald-700 font-medium">{action}</button> : null}
    </div>
  );

  const Card = ({ children, className = '' }) => (
    <div className={`rounded-3xl bg-white border border-zinc-200 shadow-sm ${className}`}>{children}</div>
  );

  const DonationPill = ({ amount, place }) => (
    <div className="flex items-center justify-between rounded-2xl bg-zinc-100 px-3 py-2 text-sm">
      <span className="font-medium">+ {amount}</span>
      <span className="text-zinc-500">{place}</span>
    </div>
  );

  const ScreenFrame = ({ children }) => (
    <div className={`${phoneClass}`}>
      <div className={screenClass}>{children}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-100 via-white to-emerald-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-700 font-semibold">FutureFund mobile concept</p>
          <h1 className="text-4xl font-semibold tracking-tight mt-2">Mobile mockup pages</h1>
          <p className="text-zinc-600 mt-3 max-w-3xl">
            A mobile-first concept for transparent political fundraising in Ghana, centered on trust, controlled money flow, and simple donor actions.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 xl:grid-cols-4">
          <ScreenFrame>
            <Header title="Discover" subtitle="Support verified independent candidates" />
            <div className="px-5 pb-24 overflow-y-auto h-[calc(100%-108px)]">
              <div className="rounded-2xl bg-zinc-100 px-4 py-3 text-sm text-zinc-500">Search by region, district, or issue</div>

              <SectionTitle>Trending campaigns</SectionTitle>
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-amber-100" />
                  <div className="flex-1">
                    <h4 className="font-semibold">Ama Sulemana</h4>
                    <p className="text-sm text-zinc-500">Tamale South · Education & jobs</p>
                  </div>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium">Verified</span>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-zinc-500 mb-1">
                    <span>Raised</span>
                    <span>GHS 21,500 / 50,000</span>
                  </div>
                  <div className="h-2 rounded-full bg-zinc-100 overflow-hidden">
                    <div className="h-full w-[43%] rounded-full bg-emerald-600" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-4 text-center text-sm">
                  <div className="rounded-2xl bg-zinc-50 p-3">
                    <p className="text-zinc-500">Donors</p>
                    <p className="font-semibold mt-1">684</p>
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-3">
                    <p className="text-zinc-500">Trust score</p>
                    <p className="font-semibold mt-1">92/100</p>
                  </div>
                </div>
                <button className="mt-4 w-full rounded-2xl bg-emerald-600 text-white py-3 font-medium">View campaign</button>
              </Card>

              <SectionTitle action="See all">By region</SectionTitle>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {['Greater Accra', 'Northern', 'Ashanti', 'Volta'].map((region) => (
                  <div key={region} className="rounded-2xl bg-white border border-zinc-200 p-4 font-medium">{region}</div>
                ))}
              </div>
            </div>
            <BottomNav />
          </ScreenFrame>

          <ScreenFrame>
            <Header title="Campaign" subtitle="Transparent fundraising for local change" />
            <div className="px-5 pb-24 overflow-y-auto h-[calc(100%-108px)]">
              <Card className="p-4 bg-gradient-to-br from-emerald-600 to-emerald-700 text-white border-0">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-white/20" />
                  <div>
                    <h4 className="font-semibold text-lg">Ama Sulemana</h4>
                    <p className="text-sm text-emerald-50">Independent · Tamale South</p>
                  </div>
                </div>
                <p className="text-sm text-emerald-50 mt-4 leading-6">
                  Building a community-powered campaign focused on youth jobs, safer roads, and school support.
                </p>
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-emerald-50 mb-1">
                    <span>Campaign goal</span>
                    <span>43%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/20 overflow-hidden">
                    <div className="h-full w-[43%] rounded-full bg-white" />
                  </div>
                  <p className="text-sm mt-2">GHS 21,500 raised of GHS 50,000</p>
                </div>
              </Card>

              <div className="grid grid-cols-3 gap-3 mt-4 text-center text-sm">
                <div className="rounded-2xl bg-white border border-zinc-200 p-3">
                  <p className="text-zinc-500">Donors</p>
                  <p className="font-semibold mt-1">684</p>
                </div>
                <div className="rounded-2xl bg-white border border-zinc-200 p-3">
                  <p className="text-zinc-500">Receipts</p>
                  <p className="font-semibold mt-1">89%</p>
                </div>
                <div className="rounded-2xl bg-white border border-zinc-200 p-3">
                  <p className="text-zinc-500">Trust</p>
                  <p className="font-semibold mt-1">92/100</p>
                </div>
              </div>

              <SectionTitle>Donate</SectionTitle>
              <div className="grid grid-cols-3 gap-3">
                {['GHS 10', 'GHS 20', 'GHS 50'].map((amt) => (
                  <button key={amt} className="rounded-2xl bg-white border border-zinc-200 py-3 font-medium">{amt}</button>
                ))}
              </div>
              <button className="mt-3 w-full rounded-2xl bg-zinc-900 text-white py-3 font-medium">Donate with MoMo</button>

              <SectionTitle>Recent support</SectionTitle>
              <div className="space-y-2">
                <DonationPill amount="GHS 10" place="Tamale" />
                <DonationPill amount="GHS 20" place="Accra" />
                <DonationPill amount="GHS 50" place="Kumasi" />
              </div>
            </div>
            <BottomNav />
          </ScreenFrame>

          <ScreenFrame>
            <Header title="Transparency" subtitle="See how every cedi is handled" />
            <div className="px-5 pb-24 overflow-y-auto h-[calc(100%-108px)]">
              <Card className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-zinc-500">Transparency score</p>
                    <h3 className="text-3xl font-semibold mt-1">92/100</h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">Excellent</span>
                </div>
                <div className="space-y-3 mt-4 text-sm">
                  {[
                    ['Funds accounted for', '84%'],
                    ['Verified receipts', '89%'],
                    ['Reporting on time', '95%'],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <div className="flex justify-between mb-1 text-zinc-600"><span>{label}</span><span>{value}</span></div>
                      <div className="h-2 rounded-full bg-zinc-100 overflow-hidden"><div className="h-full rounded-full bg-emerald-600" style={{ width: value }} /></div>
                    </div>
                  ))}
                </div>
              </Card>

              <SectionTitle>Money out</SectionTitle>
              <div className="space-y-3">
                {[
                  ['Posters & flyers', 'GHS 2,300', 'Receipt verified'],
                  ['Transport', 'GHS 1,100', 'Pending review'],
                  ['Community event', 'GHS 850', 'Receipt verified'],
                ].map(([title, amount, status]) => (
                  <Card key={title} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-medium">{title}</h4>
                        <p className="text-sm text-zinc-500 mt-1">Campaign spending item</p>
                      </div>
                      <p className="font-semibold">{amount}</p>
                    </div>
                    <div className="mt-3 text-xs inline-flex px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600">{status}</div>
                  </Card>
                ))}
              </div>
            </div>
            <BottomNav />
          </ScreenFrame>

          <ScreenFrame>
            <Header title="Candidate wallet" subtitle="Request funds with accountability" />
            <div className="px-5 pb-24 overflow-y-auto h-[calc(100%-108px)]">
              <Card className="p-4 bg-zinc-900 text-white border-0">
                <p className="text-sm text-zinc-400">Available to request</p>
                <h3 className="text-3xl font-semibold mt-1">GHS 14,250</h3>
                <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
                  <div className="rounded-2xl bg-white/5 p-3">
                    <p className="text-zinc-400">Pending</p>
                    <p className="font-semibold mt-1 text-white">GHS 2,100</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-3">
                    <p className="text-zinc-400">Held</p>
                    <p className="font-semibold mt-1 text-white">GHS 400</p>
                  </div>
                </div>
              </Card>

              <SectionTitle>Request disbursement</SectionTitle>
              <Card className="p-4 space-y-3">
                <div>
                  <p className="text-sm text-zinc-500 mb-2">Purpose</p>
                  <div className="rounded-2xl bg-zinc-100 px-4 py-3 text-sm">Nomination filing & transport</div>
                </div>
                <div>
                  <p className="text-sm text-zinc-500 mb-2">Amount</p>
                  <div className="rounded-2xl bg-zinc-100 px-4 py-3 text-sm">GHS 3,000</div>
                </div>
                <button className="w-full rounded-2xl bg-emerald-600 text-white py-3 font-medium">Submit request</button>
              </Card>

              <SectionTitle>Recent requests</SectionTitle>
              <div className="space-y-3">
                {[
                  ['Posters & flyers', 'Approved', 'GHS 2,300'],
                  ['Transport', 'Awaiting review', 'GHS 1,100'],
                ].map(([purpose, status, amount]) => (
                  <Card key={purpose} className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{purpose}</h4>
                        <p className="text-sm text-zinc-500 mt-1">{status}</p>
                      </div>
                      <span className="font-semibold">{amount}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
            <BottomNav />
          </ScreenFrame>
        </div>
      </div>
    </div>
  );
}
