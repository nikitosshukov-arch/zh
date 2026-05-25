var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });
var format_natural_water_1 = new ol.format.GeoJSON();
var features_natural_water_1 = format_natural_water_1.readFeatures(json_natural_water_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_natural_water_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_natural_water_1.addFeatures(features_natural_water_1);
var lyr_natural_water_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_natural_water_1, 
                style: style_natural_water_1,
                popuplayertitle: 'natural_water',
                interactive: true,
                title: '<img src="styles/legend/natural_water_1.png" /> natural_water'
            });
var format_natural_water_2 = new ol.format.GeoJSON();
var features_natural_water_2 = format_natural_water_2.readFeatures(json_natural_water_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_natural_water_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_natural_water_2.addFeatures(features_natural_water_2);
var lyr_natural_water_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_natural_water_2, 
                style: style_natural_water_2,
                popuplayertitle: 'natural_water',
                interactive: true,
                title: '<img src="styles/legend/natural_water_2.png" /> natural_water'
            });

lyr_OpenTopoMap_0.setVisible(true);lyr_natural_water_1.setVisible(true);lyr_natural_water_2.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_natural_water_1,lyr_natural_water_2];
lyr_natural_water_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'cargo': 'cargo', 'ferry': 'ferry', 'internet_access': 'internet_access', 'name': 'name', 'name:be': 'name:be', 'public_transport': 'public_transport', 'name:ru': 'name:ru', 'name:uk': 'name:uk', 'operator': 'operator', 'leisure': 'leisure', });
lyr_natural_water_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'CEMT': 'CEMT', 'boat': 'boat', 'name': 'name', 'name:be': 'name:be', 'name:ru': 'name:ru', 'natural': 'natural', 'type': 'type', 'water': 'water', 'name:bs': 'name:bs', 'name:de': 'name:de', 'name:pl': 'name:pl', 'name:uk': 'name:uk', 'intermittent': 'intermittent', 'salt': 'salt', 'place': 'place', });
lyr_natural_water_1.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'amenity': '', 'cargo': '', 'ferry': '', 'internet_access': '', 'name': '', 'name:be': '', 'public_transport': '', 'name:ru': '', 'name:uk': '', 'operator': '', 'leisure': '', });
lyr_natural_water_2.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'CEMT': 'TextEdit', 'boat': 'TextEdit', 'name': 'TextEdit', 'name:be': 'TextEdit', 'name:ru': 'TextEdit', 'natural': 'TextEdit', 'type': 'TextEdit', 'water': 'TextEdit', 'name:bs': 'TextEdit', 'name:de': 'TextEdit', 'name:pl': 'TextEdit', 'name:uk': 'TextEdit', 'intermittent': 'TextEdit', 'salt': 'TextEdit', 'place': 'TextEdit', });
lyr_natural_water_1.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'cargo': 'no label', 'ferry': 'no label', 'internet_access': 'no label', 'name': 'no label', 'name:be': 'no label', 'public_transport': 'no label', 'name:ru': 'no label', 'name:uk': 'no label', 'operator': 'no label', 'leisure': 'no label', });
lyr_natural_water_2.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'CEMT': 'no label', 'boat': 'no label', 'name': 'no label', 'name:be': 'no label', 'name:ru': 'no label', 'natural': 'no label', 'type': 'no label', 'water': 'no label', 'name:bs': 'no label', 'name:de': 'no label', 'name:pl': 'no label', 'name:uk': 'no label', 'intermittent': 'no label', 'salt': 'no label', 'place': 'no label', });
lyr_natural_water_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});