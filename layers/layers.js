ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:2177").setExtent([6568287.391493, 5563732.645360, 6579960.808160, 5570781.145360]);
var wms_layers = [];


        var lyr_Google_0 = new ol.layer.Tile({
            className: 'google-pale',
            'title': 'Google',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_Ortonalot_1 = new ol.layer.Tile({
            className: 'google-pale',
            'title': 'Orto nalot',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://62.83.133.12/index.php/lizmap/service/katowiceclone/katowice_clone?SERVICE=WMTS&VERSION=1.0.0&REQUEST=GetTile&LAYER=Ortofotomapa_nalot&STYLE=default&TILEMATRIXSET=EPSG:3857&TILEMATRIX={z}&TILECOL={x}&TILEROW={y}&FORMAT=image/png'
            })
        });
var format_Zakresakt20261204_2 = new ol.format.GeoJSON();
var features_Zakresakt20261204_2 = format_Zakresakt20261204_2.readFeatures(json_Zakresakt20261204_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource_Zakresakt20261204_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zakresakt20261204_2.addFeatures(features_Zakresakt20261204_2);
var lyr_Zakresakt20261204_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zakresakt20261204_2, 
                style: style_Zakresakt20261204_2,
                popuplayertitle: 'Zakres /akt. 2026.12.04',
                interactive: false,
                title: '<img src="styles/legend/Zakresakt20261204_2.png" /> Zakres /akt. 2026.12.04'
            });
var format_entitiesL_3 = new ol.format.GeoJSON();
var features_entitiesL_3 = format_entitiesL_3.readFeatures(json_entitiesL_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource_entitiesL_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_entitiesL_3.addFeatures(features_entitiesL_3);
var lyr_entitiesL_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_entitiesL_3,
maxResolution:1.9603126306583372,
 
                style: style_entitiesL_3,
                popuplayertitle: 'entitiesL',
                interactive: false,
    title: 'Linie' });
var format_entitiesP_4 = new ol.format.GeoJSON();
var features_entitiesP_4 = format_entitiesP_4.readFeatures(json_entitiesP_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource_entitiesP_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_entitiesP_4.addFeatures(features_entitiesP_4);
var lyr_entitiesP_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_entitiesP_4,
maxResolution:0.056008932304523924,
 
                style: style_entitiesP_4,
                popuplayertitle: 'entitiesP',
                interactive: false,
    title: 'Opisy / punkty' });
var format_entitiesL_5 = new ol.format.GeoJSON();
var features_entitiesL_5 = format_entitiesL_5.readFeatures(json_entitiesL_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource_entitiesL_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_entitiesL_5.addFeatures(features_entitiesL_5);
var lyr_entitiesL_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_entitiesL_5,
maxResolution:1.9603126306583372,
 
                style: style_entitiesL_5,
                popuplayertitle: 'entitiesL',
                interactive: false,
    title: 'Linie' });
var format_entitiesP_6 = new ol.format.GeoJSON();
var features_entitiesP_6 = format_entitiesP_6.readFeatures(json_entitiesP_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource_entitiesP_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_entitiesP_6.addFeatures(features_entitiesP_6);
var lyr_entitiesP_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_entitiesP_6,
maxResolution:0.056008932304523924,
 
                style: style_entitiesP_6,
                popuplayertitle: 'entitiesP',
                interactive: false,
    title: 'Opisy / punkty' });
var format_entitiesL_7 = new ol.format.GeoJSON();
var features_entitiesL_7 = format_entitiesL_7.readFeatures(json_entitiesL_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource_entitiesL_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_entitiesL_7.addFeatures(features_entitiesL_7);
var lyr_entitiesL_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_entitiesL_7,
maxResolution:1.9603126306583372,
 
                style: style_entitiesL_7,
                popuplayertitle: 'entitiesL',
                interactive: false,
    title: 'Linie' });
var format_entitiesP_8 = new ol.format.GeoJSON();
var features_entitiesP_8 = format_entitiesP_8.readFeatures(json_entitiesP_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource_entitiesP_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_entitiesP_8.addFeatures(features_entitiesP_8);
var lyr_entitiesP_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_entitiesP_8,
maxResolution:0.056008932304523924,
 
                style: style_entitiesP_8,
                popuplayertitle: 'entitiesP',
                interactive: false,
    title: 'Opisy / punkty' });
var format_entitiesL_9 = new ol.format.GeoJSON();
var features_entitiesL_9 = format_entitiesL_9.readFeatures(json_entitiesL_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource_entitiesL_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_entitiesL_9.addFeatures(features_entitiesL_9);
var lyr_entitiesL_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_entitiesL_9,
maxResolution:1.9603126306583372,
 
                style: style_entitiesL_9,
                popuplayertitle: 'entitiesL',
                interactive: false,
    title: 'Linie' });
var format_entitiesP_10 = new ol.format.GeoJSON();
var features_entitiesP_10 = format_entitiesP_10.readFeatures(json_entitiesP_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource_entitiesP_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_entitiesP_10.addFeatures(features_entitiesP_10);
var lyr_entitiesP_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_entitiesP_10,
maxResolution:0.056008932304523924,
 
                style: style_entitiesP_10,
                popuplayertitle: 'entitiesP',
                interactive: false,
    title: 'Opisy / punkty' });
var group_1Pomiaryistniejcychobiektw = new ol.layer.Group({
                                layers: [lyr_entitiesL_9,lyr_entitiesP_10,],
                                fold: 'close',
                                title: '1. Pomiary istniejących obiektów'});
var group_2Pomiarynowychobiektw = new ol.layer.Group({
                                layers: [lyr_entitiesL_7,lyr_entitiesP_8,],
                                fold: 'close',
                                title: '2. Pomiary nowych obiektów'});
var group_3Katowiceszara = new ol.layer.Group({
                                layers: [lyr_entitiesL_5,lyr_entitiesP_6,],
                                fold: 'close',
                                title: '3. Katowice szara'});
var group_4Katowiceszara2 = new ol.layer.Group({
                                layers: [lyr_entitiesL_3,lyr_entitiesP_4,],
                                fold: 'close',
                                title: '4. Katowice szara 2'});

lyr_Google_0.setVisible(false);lyr_Ortonalot_1.setVisible(true);lyr_Zakresakt20261204_2.setVisible(true);lyr_entitiesL_3.setVisible(true);lyr_entitiesP_4.setVisible(true);lyr_entitiesL_5.setVisible(true);lyr_entitiesP_6.setVisible(true);lyr_entitiesL_7.setVisible(true);lyr_entitiesP_8.setVisible(true);lyr_entitiesL_9.setVisible(true);lyr_entitiesP_10.setVisible(true);
var layersList = [lyr_Google_0,lyr_Ortonalot_1,lyr_Zakresakt20261204_2,group_4Katowiceszara2,group_3Katowiceszara,group_2Pomiarynowychobiektw,group_1Pomiaryistniejcychobiektw];
lyr_Zakresakt20261204_2.set('fieldAliases', {'fid': 'fid', });
lyr_entitiesL_3.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr_entitiesP_4.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr_entitiesL_5.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr_entitiesP_6.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr_entitiesL_7.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr_entitiesP_8.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr_entitiesL_9.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr_entitiesP_10.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr_Zakresakt20261204_2.set('fieldImages', {'fid': 'TextEdit', });
lyr_entitiesL_3.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr_entitiesP_4.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr_entitiesL_5.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr_entitiesP_6.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr_entitiesL_7.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr_entitiesP_8.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr_entitiesL_9.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr_entitiesP_10.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr_Zakresakt20261204_2.set('fieldLabels', {'fid': 'no label', });
lyr_entitiesL_3.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr_entitiesP_4.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr_entitiesL_5.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr_entitiesP_6.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr_entitiesL_7.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr_entitiesP_8.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr_entitiesL_9.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr_entitiesP_10.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr_entitiesP_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});