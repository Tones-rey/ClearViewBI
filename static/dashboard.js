let mainChart;
let currentDepartment = "Finance";

const baseDashboards = {
    Finance: {
    title: "Finance Dashboard",
    description: "Financieel overzicht van omzet, kosten, winst, cashflow, budgetcontrole en kwartaalrapportages.",
    kpis: ["Omzet", "Kosten", "Netto winst", "Budget benut"],
    values: [245000, 132000, 113000, 84.5],
    labels: ["Q1", "Q2", "Q3", "Q4"],
    chartData: [145000, 178000, 212000, 245000],
    insights: [
        "De omzet groeit structureel richting Q4 met een sterke winstbijdrage.",
        "Budgetbenutting blijft onder controle, maar kostenbewaking blijft noodzakelijk.",
        "Management kan sturen op cashflow, marges en budget vs actual analyses."
    ]
},

    HR: {
    title: "HR Dashboard",
    description: "Inzicht in personeelsbeheer, bezetting, ziekteverzuim, personeelskosten en medewerkerstrends.",
    kpis: ["FTE", "Ziekteverzuim", "Personeelsverloop", "Loonkosten"],
    values: [128, 4.8, 7.2, 410000],
    labels: ["Q1", "Q2", "Q3", "Q4"],
    chartData: [118, 121, 125, 128],
    insights: [
        "De personeelsbezetting groeit geleidelijk door nieuwe aanwervingen.",
        "Het ziekteverzuim blijft binnen de gewenste HR norm van <5%.",
        "HR kan sturen op retentie, bezetting en loonontwikkeling."
    ]
},

    Sales: {
    title: "Sales Dashboard",
    description: "Overzicht van verkoopprestaties, sales pipeline, targets, conversie en klantgroei.",
    kpis: ["Sales omzet", "Pipeline waarde", "Conversieratio", "Nieuwe klanten"],
    values: [320000, 580000, 22.5, 44],
    labels: ["Q1", "Q2", "Q3", "Q4"],
    chartData: [185000, 230000, 275000, 320000],
    insights: [
        "Sales groeit sterk richting Q4 en presteert boven target.",
        "De pipeline waarde laat zien dat er voldoende commerciële kansen zijn.",
        "Management kan sturen op conversie, klantsegmenten en dealwaarde."
    ]
},

    SupplyChain: {
    title: "Supply Chain Dashboard",
    description: "Inzicht in voorraadbeheer, logistiek, leveranciersprestaties, backorders en operationele efficiëntie.",
    kpis: ["Voorraadwaarde", "Leverbetrouwbaarheid", "Backorders", "Gem. levertijd"],
    values: [780000, 91.4, 24, 6.2],
    labels: ["Q1", "Q2", "Q3", "Q4"],
    chartData: [72, 78, 86, 91],
    insights: [
        "Leverbetrouwbaarheid stijgt structureel richting Q4.",
        "Backorders blijven een aandachtspunt binnen operations.",
        "Management kan sturen op voorraadoptimalisatie en leveranciersprestaties."
    ]
},

    Marketing: {
    title: "Marketing Dashboard",
    description: "Analyse van campagnes, leads, engagement, social media groei en marketingrendement.",
    kpis: ["Nieuwe leads", "Campagnes actief", "Followers", "CTR"],
    values: [1840, 12, 24500, 7.8],
    labels: ["Q1", "Q2", "Q3", "Q4"],
    chartData: [820, 1120, 1480, 1840],
    insights: [
        "Marketingcampagnes zorgen voor sterke leadgroei in Q3 en Q4.",
        "Social media engagement groeit structureel per kwartaal.",
        "Management kan sturen op ROI, campagnes en conversieoptimalisatie."
    ]
},
    
}

const yearMultiplier = {
    "2026": 1,
    "2025": 0.82,
    "2024": 0.68
};

const regionMultiplier = {
    "Alle": 1,
    "Paramaribo": 0.55,
    "Wanica": 0.28,
    "Nickerie": 0.17
};

function formatValue(value, label){
    if(label.includes("Omzet") || label.includes("Kosten") || label.includes("Winst") || label.includes("Loonkosten") || label.includes("Voorraad") || label.includes("Inkoop")){
        return "SRD " + Math.round(value).toLocaleString("nl-NL");
    }

    if(label.includes("marge") || label.includes("verzuim") || label.includes("Conversie") || label.includes("Leveringen")){
        return value.toFixed(1) + "%";
    }

    if(label.includes("levertijd")){
        return value.toFixed(1) + " dagen";
    }

    if(label.includes("Verlof")){
        return Math.round(value).toLocaleString("nl-NL") + " uur";
    }

    return Math.round(value).toLocaleString("nl-NL");
}

function showDashboard(type, button = null){
    currentDepartment = type;

    const buttons = document.querySelectorAll(".dept-btn");
    buttons.forEach(btn => btn.classList.remove("active"));

    if(button){
        button.classList.add("active");
    }

    updateDashboard();
}

function updateDashboard(){
    const year = document.getElementById("yearFilter").value;
    const region = document.getElementById("regionFilter").value;

    const multiplier = yearMultiplier[year] * regionMultiplier[region];
    const dashboard = baseDashboards[currentDepartment];

    document.getElementById("dashboardTitle").textContent = dashboard.title;
    document.getElementById("dashboardDescription").textContent =
        dashboard.description + ` Geselecteerd: ${year} | ${region}`;

    for(let i = 0; i < 4; i++){
        const value = dashboard.values[i] * multiplier;

        document.getElementById(`kpi${i+1}Title`).textContent = dashboard.kpis[i];
        document.getElementById(`kpi${i+1}Value`).textContent = formatValue(value, dashboard.kpis[i]);
        document.getElementById(`kpi${i+1}Sub`).textContent = region === "Alle"
            ? "Totaaloverzicht"
            : `Gefilterd op ${region}`;
    }

    document.getElementById("chartTitle").textContent = dashboard.title + " trend";

    const filteredChartData = dashboard.chartData.map(value => value * multiplier);

    document.getElementById("insight1").textContent = dashboard.insights[0];
    document.getElementById("insight2").textContent = dashboard.insights[1];
    document.getElementById("insight3").textContent = dashboard.insights[2];

    updateChart(dashboard.labels, filteredChartData);
}

function updateChart(labels, chartData){
    const ctx = document.getElementById("mainChart");

    if(mainChart){
        mainChart.destroy();
    }

    mainChart = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Performance",
                data: chartData,
                borderWidth: 3,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("yearFilter").addEventListener("change", updateDashboard);
    document.getElementById("regionFilter").addEventListener("change", updateDashboard);

    showDashboard("Finance", document.querySelector(".dept-btn"));

function simulateRealtimeData(){
    const kpiValues = document.querySelectorAll("[id^='kpi'][id$='Value']");

    kpiValues.forEach(kpi => {
        kpi.classList.add("pulse");
    });

    setTimeout(() => {
        kpiValues.forEach(kpi => {
            kpi.classList.remove("pulse");
        });
    }, 800);
}

setInterval(() => {
    simulateRealtimeData();
}, 5000);

});