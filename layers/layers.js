var wms_layers = [];


        var lyr__0 = new ol.layer.Tile({
            'title': '中国地图',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://webst01.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1,
maxResolution:140022.3307613098,
 
                style: style__1,
                popuplayertitle: '文人-明',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> 文人-明'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: '沱江',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> 沱江'
            });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3, 
                style: style__3,
                popuplayertitle: '文人-五代十国',
                interactive: true,
                title: '<img src="styles/legend/_3.png" /> 文人-五代十国'
            });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__4, 
                style: style__4,
                popuplayertitle: '文人-清',
                interactive: true,
                title: '<img src="styles/legend/_4.png" /> 文人-清'
            });
var format__5 = new ol.format.GeoJSON();
var features__5 = format__5.readFeatures(json__5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__5.addFeatures(features__5);
var lyr__5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__5, 
                style: style__5,
                popuplayertitle: '文人-元',
                interactive: true,
                title: '<img src="styles/legend/_5.png" /> 文人-元'
            });
var format__6 = new ol.format.GeoJSON();
var features__6 = format__6.readFeatures(json__6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__6.addFeatures(features__6);
var lyr__6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__6, 
                style: style__6,
                popuplayertitle: '文人-宋',
                interactive: true,
                title: '<img src="styles/legend/_6.png" /> 文人-宋'
            });
var format__7 = new ol.format.GeoJSON();
var features__7 = format__7.readFeatures(json__7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__7.addFeatures(features__7);
var lyr__7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__7, 
                style: style__7,
                popuplayertitle: '文人-唐',
                interactive: true,
                title: '<img src="styles/legend/_7.png" /> 文人-唐'
            });
var format__8 = new ol.format.GeoJSON();
var features__8 = format__8.readFeatures(json__8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__8.addFeatures(features__8);
var lyr__8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__8, 
                style: style__8,
                popuplayertitle: '文人-三国',
                interactive: true,
                title: '<img src="styles/legend/_8.png" /> 文人-三国'
            });
var format__9 = new ol.format.GeoJSON();
var features__9 = format__9.readFeatures(json__9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__9.addFeatures(features__9);
var lyr__9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__9, 
                style: style__9,
                popuplayertitle: '文人-汉',
                interactive: true,
                title: '<img src="styles/legend/_9.png" /> 文人-汉'
            });
var format__10 = new ol.format.GeoJSON();
var features__10 = format__10.readFeatures(json__10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__10.addFeatures(features__10);
var lyr__10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__10, 
                style: style__10,
                popuplayertitle: '文人-周',
                interactive: true,
                title: '<img src="styles/legend/_10.png" /> 文人-周'
            });

lyr__0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);lyr__3.setVisible(true);lyr__4.setVisible(true);lyr__5.setVisible(true);lyr__6.setVisible(true);lyr__7.setVisible(true);lyr__8.setVisible(true);lyr__9.setVisible(true);lyr__10.setVisible(true);
var layersList = [lyr__0,lyr__1,lyr__2,lyr__3,lyr__4,lyr__5,lyr__6,lyr__7,lyr__8,lyr__9,lyr__10];
lyr__1.set('fieldAliases', {'fid': 'fid', '姓名': '姓名', '朝代': '朝代', '籍贯(原名)': '籍贯(原名)', '籍贯(现代)': '籍贯(现代)', '经度': '经度', '纬度': '纬度', '简介': '简介', '主要作品': '主要作品', });
lyr__2.set('fieldAliases', {'fid': 'fid', });
lyr__3.set('fieldAliases', {'fid': 'fid', '姓名': '姓名', '朝代': '朝代', '籍贯(原名)': '籍贯(原名)', '籍贯(现代)': '籍贯(现代)', '经度': '经度', '纬度': '纬度', '简介': '简介', '主要作品': '主要作品', });
lyr__4.set('fieldAliases', {'fid': 'fid', '姓名': '姓名', '朝代': '朝代', '籍贯(原名)': '籍贯(原名)', '籍贯(现代)': '籍贯(现代)', '经度': '经度', '纬度': '纬度', '简介': '简介', '主要作品': '主要作品', });
lyr__5.set('fieldAliases', {'fid': 'fid', '姓名': '姓名', '朝代': '朝代', '籍贯(原名)': '籍贯(原名)', '籍贯(现代)': '籍贯(现代)', '经度': '经度', '纬度': '纬度', '简介': '简介', '主要作品': '主要作品', });
lyr__6.set('fieldAliases', {'fid': 'fid', '姓名': '姓名', '朝代': '朝代', '籍贯(原名)': '籍贯(原名)', '籍贯(现代)': '籍贯(现代)', '经度': '经度', '纬度': '纬度', '简介': '简介', '主要作品': '主要作品', });
lyr__7.set('fieldAliases', {'fid': 'fid', '姓名': '姓名', '朝代': '朝代', '籍贯(原名)': '籍贯(原名)', '籍贯(现代)': '籍贯(现代)', '经度': '经度', '纬度': '纬度', '简介': '简介', '主要作品': '主要作品', });
lyr__8.set('fieldAliases', {'fid': 'fid', '姓名': '姓名', '朝代': '朝代', '籍贯(原名)': '籍贯(原名)', '籍贯(现代)': '籍贯(现代)', '经度': '经度', '纬度': '纬度', '简介': '简介', '主要作品': '主要作品', });
lyr__9.set('fieldAliases', {'fid': 'fid', '姓名': '姓名', '朝代': '朝代', '籍贯(原名)': '籍贯(原名)', '籍贯(现代)': '籍贯(现代)', '经度': '经度', '纬度': '纬度', '简介': '简介', '主要作品': '主要作品', });
lyr__10.set('fieldAliases', {'fid': 'fid', '姓名': '姓名', '朝代': '朝代', '籍贯(原名)': '籍贯(原名)', '籍贯(现代)': '籍贯(现代)', '经度': '经度', '纬度': '纬度', '简介': '简介', '主要作品': '主要作品', });
lyr__1.set('fieldImages', {'fid': 'TextEdit', '姓名': 'TextEdit', '朝代': 'TextEdit', '籍贯(原名)': 'TextEdit', '籍贯(现代)': 'TextEdit', '经度': 'TextEdit', '纬度': 'TextEdit', '简介': 'TextEdit', '主要作品': 'TextEdit', });
lyr__2.set('fieldImages', {'fid': 'TextEdit', });
lyr__3.set('fieldImages', {'fid': 'TextEdit', '姓名': 'TextEdit', '朝代': 'TextEdit', '籍贯(原名)': 'TextEdit', '籍贯(现代)': 'TextEdit', '经度': 'TextEdit', '纬度': 'TextEdit', '简介': 'TextEdit', '主要作品': 'TextEdit', });
lyr__4.set('fieldImages', {'fid': 'TextEdit', '姓名': 'TextEdit', '朝代': 'TextEdit', '籍贯(原名)': 'TextEdit', '籍贯(现代)': 'TextEdit', '经度': 'TextEdit', '纬度': 'TextEdit', '简介': 'TextEdit', '主要作品': 'TextEdit', });
lyr__5.set('fieldImages', {'fid': 'TextEdit', '姓名': 'TextEdit', '朝代': 'TextEdit', '籍贯(原名)': 'TextEdit', '籍贯(现代)': 'TextEdit', '经度': 'TextEdit', '纬度': 'TextEdit', '简介': 'TextEdit', '主要作品': 'TextEdit', });
lyr__6.set('fieldImages', {'fid': 'TextEdit', '姓名': 'TextEdit', '朝代': 'TextEdit', '籍贯(原名)': 'TextEdit', '籍贯(现代)': 'TextEdit', '经度': 'TextEdit', '纬度': 'TextEdit', '简介': 'TextEdit', '主要作品': 'TextEdit', });
lyr__7.set('fieldImages', {'fid': 'TextEdit', '姓名': 'TextEdit', '朝代': 'TextEdit', '籍贯(原名)': 'TextEdit', '籍贯(现代)': 'TextEdit', '经度': 'TextEdit', '纬度': 'TextEdit', '简介': 'TextEdit', '主要作品': 'TextEdit', });
lyr__8.set('fieldImages', {'fid': 'TextEdit', '姓名': 'TextEdit', '朝代': 'TextEdit', '籍贯(原名)': 'TextEdit', '籍贯(现代)': 'TextEdit', '经度': 'TextEdit', '纬度': 'TextEdit', '简介': 'TextEdit', '主要作品': 'TextEdit', });
lyr__9.set('fieldImages', {'fid': 'TextEdit', '姓名': 'TextEdit', '朝代': 'TextEdit', '籍贯(原名)': 'TextEdit', '籍贯(现代)': 'TextEdit', '经度': 'TextEdit', '纬度': 'TextEdit', '简介': 'TextEdit', '主要作品': 'TextEdit', });
lyr__10.set('fieldImages', {'fid': 'TextEdit', '姓名': 'TextEdit', '朝代': 'TextEdit', '籍贯(原名)': 'TextEdit', '籍贯(现代)': 'TextEdit', '经度': 'TextEdit', '纬度': 'TextEdit', '简介': 'TextEdit', '主要作品': 'TextEdit', });
lyr__1.set('fieldLabels', {'fid': 'no label', '姓名': 'inline label - always visible', '朝代': 'inline label - always visible', '籍贯(原名)': 'inline label - visible with data', '籍贯(现代)': 'inline label - visible with data', '经度': 'hidden field', '纬度': 'hidden field', '简介': 'inline label - always visible', '主要作品': 'inline label - always visible', });
lyr__2.set('fieldLabels', {'fid': 'no label', });
lyr__3.set('fieldLabels', {'fid': 'no label', '姓名': 'inline label - always visible', '朝代': 'inline label - always visible', '籍贯(原名)': 'inline label - visible with data', '籍贯(现代)': 'inline label - visible with data', '经度': 'hidden field', '纬度': 'hidden field', '简介': 'inline label - always visible', '主要作品': 'inline label - always visible', });
lyr__4.set('fieldLabels', {'fid': 'no label', '姓名': 'inline label - always visible', '朝代': 'inline label - always visible', '籍贯(原名)': 'inline label - visible with data', '籍贯(现代)': 'inline label - visible with data', '经度': 'hidden field', '纬度': 'hidden field', '简介': 'inline label - always visible', '主要作品': 'inline label - always visible', });
lyr__5.set('fieldLabels', {'fid': 'no label', '姓名': 'inline label - always visible', '朝代': 'inline label - always visible', '籍贯(原名)': 'inline label - visible with data', '籍贯(现代)': 'inline label - visible with data', '经度': 'hidden field', '纬度': 'hidden field', '简介': 'inline label - always visible', '主要作品': 'inline label - always visible', });
lyr__6.set('fieldLabels', {'fid': 'no label', '姓名': 'inline label - always visible', '朝代': 'inline label - always visible', '籍贯(原名)': 'inline label - visible with data', '籍贯(现代)': 'inline label - visible with data', '经度': 'hidden field', '纬度': 'hidden field', '简介': 'inline label - always visible', '主要作品': 'inline label - always visible', });
lyr__7.set('fieldLabels', {'fid': 'no label', '姓名': 'inline label - always visible', '朝代': 'inline label - always visible', '籍贯(原名)': 'inline label - visible with data', '籍贯(现代)': 'inline label - visible with data', '经度': 'hidden field', '纬度': 'hidden field', '简介': 'inline label - always visible', '主要作品': 'inline label - always visible', });
lyr__8.set('fieldLabels', {'fid': 'no label', '姓名': 'inline label - always visible', '朝代': 'inline label - always visible', '籍贯(原名)': 'inline label - visible with data', '籍贯(现代)': 'inline label - visible with data', '经度': 'hidden field', '纬度': 'hidden field', '简介': 'inline label - always visible', '主要作品': 'inline label - always visible', });
lyr__9.set('fieldLabels', {'fid': 'no label', '姓名': 'inline label - always visible', '朝代': 'inline label - always visible', '籍贯(原名)': 'inline label - visible with data', '籍贯(现代)': 'inline label - visible with data', '经度': 'hidden field', '纬度': 'hidden field', '简介': 'inline label - always visible', '主要作品': 'inline label - always visible', });
lyr__10.set('fieldLabels', {'fid': 'no label', '姓名': 'inline label - always visible', '朝代': 'inline label - always visible', '籍贯(原名)': 'inline label - visible with data', '籍贯(现代)': 'inline label - visible with data', '经度': 'hidden field', '纬度': 'hidden field', '简介': 'inline label - always visible', '主要作品': 'inline label - always visible', });
lyr__10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});