export default function ChartLayout({
      children,
      lineChart,
      barChart,
      heatMap,
}: Readonly<{
      children: React.ReactNode;
      lineChart: React.ReactNode;
      barChart: React.ReactNode;
      heatMap: React.ReactNode;
}>){
      return(
            <div>
                  <h1>Charts Layout</h1>
                  {children}
                  <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-green-700 rounded-xl p-4 shadow-sm h-64">
                              <h2>Line Chart</h2>
                              {lineChart}
                        </div>
                        <div className="bg-blue-700 rounded-xl p-4 shadow-sm h-64">
                              <h2>Bar Chart</h2>
                              {barChart}
                        </div>
                        
                  </div>
                  <div className="bg-yellow-700 rounded-xl p-4 shadow-sm h-72">
                              <h2>Heat Map</h2>
                              {heatMap}
                  </div>
                  </div>
            </div>
      )
}