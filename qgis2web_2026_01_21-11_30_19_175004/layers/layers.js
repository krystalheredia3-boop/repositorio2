var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PUNTOS_CALOR_2025_1 = new ol.format.GeoJSON();
var features_PUNTOS_CALOR_2025_1 = format_PUNTOS_CALOR_2025_1.readFeatures(json_PUNTOS_CALOR_2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PUNTOS_CALOR_2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PUNTOS_CALOR_2025_1.addFeatures(features_PUNTOS_CALOR_2025_1);
var lyr_PUNTOS_CALOR_2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PUNTOS_CALOR_2025_1, 
                style: style_PUNTOS_CALOR_2025_1,
                popuplayertitle: 'PUNTOS_CALOR_2025',
                interactive: true,
    title: 'PUNTOS_CALOR_2025<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_0.png" /> AGRICULTURADEHUMEDAD<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_1.png" /> AGRICULTURADERIEGO<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_2.png" /> AGRICULTURADETEMPORAL<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_3.png" /> BOSQUEDEENCINO<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_4.png" /> BOSQUEDEENCINO-PINO<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_5.png" /> BOSQUEDEENCINOCONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_6.png" /> BOSQUEDEPINO<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_7.png" /> BOSQUEDEPINO-ENCINO<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_8.png" /> BOSQUEDEPINO-ENCINOCONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_9.png" /> BOSQUEDEPINOCONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_10.png" /> CUERPODEAGUA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_11.png" /> DESPROVISTODEVEGETACION<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_12.png" /> MANGLAR<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_13.png" /> MANGLARCONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_14.png" /> MATORRALCRASICAULE<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_15.png" /> MATORRALCRASICAULECONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_16.png" /> MATORRALDESERTICOMICROFILO<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_17.png" /> MATORRALDESERTICOROSETOFILO<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_18.png" /> MATORRALESPINOSOTAMAULIPECOCONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_19.png" /> MEZQUITALTROPICAL<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_20.png" /> PASTIZALCULTIVADO<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_21.png" /> PASTIZALINDUCIDO<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_22.png" /> PASTIZALNATURAL<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_23.png" /> PASTIZALNATURALCONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_24.png" /> SELVAALTAPERENNIFOLIACONVEGETACIONSECUNDARIAARBOREA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_25.png" /> SELVAALTAPERENNIFOLIACONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_26.png" /> SELVABAJACADUCIFOLIA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_27.png" /> SELVABAJACADUCIFOLIACONVEGETACIONSECUNDARIAARBOREA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_28.png" /> SELVABAJACADUCIFOLIACONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_29.png" /> SELVABAJAESPINOSASUBPERENNIFOLIACONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_30.png" /> SELVAMEDIANACADUCIFOLIACONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_31.png" /> SELVAMEDIANASUBCADUCIFOLIA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_32.png" /> SELVAMEDIANASUBCADUCIFOLIACONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_33.png" /> SELVAMEDIANASUBPERENNIFOLIACONVEGETACIONSECUNDARIAARBOREA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_34.png" /> SINVEGETACIONAPARENTE<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_35.png" /> TULAR<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_36.png" /> VEGETACIONDEGALERIA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_37.png" /> VEGETACIONHALOFILAHIDROFILA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_38.png" /> VEGETACIONHALOFILAXEROFILACONVEGETACIONSECUNDARIAARBUSTIVA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_39.png" /> ZONAURBANA<br />\
    <img src="styles/legend/PUNTOS_CALOR_2025_1_40.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_PUNTOS_CALOR_2025_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_PUNTOS_CALOR_2025_1];
lyr_PUNTOS_CALOR_2025_1.set('fieldAliases', {'fecha': 'fecha', 'X': 'X', 'Y': 'Y', 'nom_estado': 'nom_estado', 'nom_mun': 'nom_mun', 'vegetacion': 'vegetacion', 'pendiente': 'pendiente', });
lyr_PUNTOS_CALOR_2025_1.set('fieldImages', {'fecha': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'nom_estado': 'TextEdit', 'nom_mun': 'TextEdit', 'vegetacion': 'TextEdit', 'pendiente': 'TextEdit', });
lyr_PUNTOS_CALOR_2025_1.set('fieldLabels', {'fecha': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', 'nom_estado': 'header label - always visible', 'nom_mun': 'header label - always visible', 'vegetacion': 'header label - always visible', 'pendiente': 'header label - always visible', });
lyr_PUNTOS_CALOR_2025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});