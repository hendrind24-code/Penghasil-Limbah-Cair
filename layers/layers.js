var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_UKLUPL_1 = new ol.format.GeoJSON();
var features_UKLUPL_1 = format_UKLUPL_1.readFeatures(json_UKLUPL_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UKLUPL_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UKLUPL_1.addFeatures(features_UKLUPL_1);
var lyr_UKLUPL_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UKLUPL_1, 
                style: style_UKLUPL_1,
                popuplayertitle: 'UKL-UPL',
                interactive: true,
                title: '<img src="styles/legend/UKLUPL_1.png" /> UKL-UPL'
            });
var format_SPPL_2 = new ol.format.GeoJSON();
var features_SPPL_2 = format_SPPL_2.readFeatures(json_SPPL_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPPL_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPPL_2.addFeatures(features_SPPL_2);
var lyr_SPPL_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPPL_2, 
                style: style_SPPL_2,
                popuplayertitle: 'SPPL',
                interactive: true,
                title: '<img src="styles/legend/SPPL_2.png" /> SPPL'
            });
var format_SPALDT_3 = new ol.format.GeoJSON();
var features_SPALDT_3 = format_SPALDT_3.readFeatures(json_SPALDT_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPALDT_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPALDT_3.addFeatures(features_SPALDT_3);
var lyr_SPALDT_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPALDT_3, 
                style: style_SPALDT_3,
                popuplayertitle: 'SPALD-T',
                interactive: true,
                title: '<img src="styles/legend/SPALDT_3.png" /> SPALD-T'
            });
var format_SPPL_MultiRingBuffer_4 = new ol.format.GeoJSON();
var features_SPPL_MultiRingBuffer_4 = format_SPPL_MultiRingBuffer_4.readFeatures(json_SPPL_MultiRingBuffer_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPPL_MultiRingBuffer_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPPL_MultiRingBuffer_4.addFeatures(features_SPPL_MultiRingBuffer_4);
var lyr_SPPL_MultiRingBuffer_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPPL_MultiRingBuffer_4, 
                style: style_SPPL_MultiRingBuffer_4,
                popuplayertitle: 'SPPL_MultiRingBuffer',
                interactive: true,
                title: '<img src="styles/legend/SPPL_MultiRingBuffer_4.png" /> SPPL_MultiRingBuffer'
            });
var format_SPALDT_MultiRingBuffer_5 = new ol.format.GeoJSON();
var features_SPALDT_MultiRingBuffer_5 = format_SPALDT_MultiRingBuffer_5.readFeatures(json_SPALDT_MultiRingBuffer_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPALDT_MultiRingBuffer_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPALDT_MultiRingBuffer_5.addFeatures(features_SPALDT_MultiRingBuffer_5);
var lyr_SPALDT_MultiRingBuffer_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPALDT_MultiRingBuffer_5, 
                style: style_SPALDT_MultiRingBuffer_5,
                popuplayertitle: 'SPALD-T_MultiRingBuffer',
                interactive: true,
                title: '<img src="styles/legend/SPALDT_MultiRingBuffer_5.png" /> SPALD-T_MultiRingBuffer'
            });
var format_UKLUPL_MultiRingBuffer_6 = new ol.format.GeoJSON();
var features_UKLUPL_MultiRingBuffer_6 = format_UKLUPL_MultiRingBuffer_6.readFeatures(json_UKLUPL_MultiRingBuffer_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UKLUPL_MultiRingBuffer_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UKLUPL_MultiRingBuffer_6.addFeatures(features_UKLUPL_MultiRingBuffer_6);
var lyr_UKLUPL_MultiRingBuffer_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UKLUPL_MultiRingBuffer_6, 
                style: style_UKLUPL_MultiRingBuffer_6,
                popuplayertitle: 'UKL-UPL_MultiRingBuffer',
                interactive: true,
                title: '<img src="styles/legend/UKLUPL_MultiRingBuffer_6.png" /> UKL-UPL_MultiRingBuffer'
            });
var format_SUNGAI_LN_7 = new ol.format.GeoJSON();
var features_SUNGAI_LN_7 = format_SUNGAI_LN_7.readFeatures(json_SUNGAI_LN_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SUNGAI_LN_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SUNGAI_LN_7.addFeatures(features_SUNGAI_LN_7);
var lyr_SUNGAI_LN_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SUNGAI_LN_7, 
                style: style_SUNGAI_LN_7,
                popuplayertitle: 'SUNGAI_LN',
                interactive: true,
                title: '<img src="styles/legend/SUNGAI_LN_7.png" /> SUNGAI_LN'
            });
var format_BatasAdministrasi_8 = new ol.format.GeoJSON();
var features_BatasAdministrasi_8 = format_BatasAdministrasi_8.readFeatures(json_BatasAdministrasi_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasi_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasi_8.addFeatures(features_BatasAdministrasi_8);
var lyr_BatasAdministrasi_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasi_8, 
                style: style_BatasAdministrasi_8,
                popuplayertitle: 'Batas Administrasi',
                interactive: true,
                title: '<img src="styles/legend/BatasAdministrasi_8.png" /> Batas Administrasi'
            });
var format_BatasKabupaten_9 = new ol.format.GeoJSON();
var features_BatasKabupaten_9 = format_BatasKabupaten_9.readFeatures(json_BatasKabupaten_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKabupaten_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKabupaten_9.addFeatures(features_BatasKabupaten_9);
var lyr_BatasKabupaten_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKabupaten_9, 
                style: style_BatasKabupaten_9,
                popuplayertitle: 'Batas Kabupaten',
                interactive: true,
                title: '<img src="styles/legend/BatasKabupaten_9.png" /> Batas Kabupaten'
            });
var format_KecamatanTemanggung_10 = new ol.format.GeoJSON();
var features_KecamatanTemanggung_10 = format_KecamatanTemanggung_10.readFeatures(json_KecamatanTemanggung_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KecamatanTemanggung_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KecamatanTemanggung_10.addFeatures(features_KecamatanTemanggung_10);
var lyr_KecamatanTemanggung_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KecamatanTemanggung_10, 
                style: style_KecamatanTemanggung_10,
                popuplayertitle: 'Kecamatan Temanggung',
                interactive: true,
                title: '<img src="styles/legend/KecamatanTemanggung_10.png" /> Kecamatan Temanggung'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_UKLUPL_1.setVisible(true);lyr_SPPL_2.setVisible(true);lyr_SPALDT_3.setVisible(true);lyr_SPPL_MultiRingBuffer_4.setVisible(true);lyr_SPALDT_MultiRingBuffer_5.setVisible(true);lyr_UKLUPL_MultiRingBuffer_6.setVisible(true);lyr_SUNGAI_LN_7.setVisible(true);lyr_BatasAdministrasi_8.setVisible(true);lyr_BatasKabupaten_9.setVisible(true);lyr_KecamatanTemanggung_10.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_UKLUPL_1,lyr_SPPL_2,lyr_SPALDT_3,lyr_SPPL_MultiRingBuffer_4,lyr_SPALDT_MultiRingBuffer_5,lyr_UKLUPL_MultiRingBuffer_6,lyr_SUNGAI_LN_7,lyr_BatasAdministrasi_8,lyr_BatasKabupaten_9,lyr_KecamatanTemanggung_10];
lyr_UKLUPL_1.set('fieldAliases', {'Deployment': 'Deployment', 'Enumerator': 'Enumerator', 'Status': 'Status', 'Response Code': 'Response Code', 'Drafted On': 'Drafted On', 'Submitted On': 'Submitted On', 'Draft Name': 'Draft Name', 'Last Modified On': 'Last Modified On', 'Last Modified By': 'Last Modified By', 'Approval Level': 'Approval Level', 'Rejection message': 'Rejection message', 'Number of Rejections': 'Number of Rejections', 'Number of Edits': 'Number of Edits', 'IP Address': 'IP Address', 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi': 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi', 'Nama Pemilik / Penanggung Jawab': 'Nama Pemilik / Penanggung Jawab', 'Alamat Lengkap': 'Alamat Lengkap', 'Kecamatan': 'Kecamatan', 'Desa/ Kelurahan': 'Desa/ Kelurahan', 'Koordinat Lokasi (GPS) (latitude)': 'Koordinat Lokasi (GPS) (latitude)', 'Koordinat Lokasi (GPS) (longitude)': 'Koordinat Lokasi (GPS) (longitude)', 'Koordinat Lokasi (GPS) (method)': 'Koordinat Lokasi (GPS) (method)', 'Koordinat Lokasi (GPS) (administrative region)': 'Koordinat Lokasi (GPS) (administrative region)', 'Koordinat Lokasi (GPS) (accuracy)': 'Koordinat Lokasi (GPS) (accuracy)', 'Koordinat Lokasi (GPS) (altitude)': 'Koordinat Lokasi (GPS) (altitude)', 'Tanggal Survei': 'Tanggal Survei', 'Petugas Survei': 'Petugas Survei', 'Skala Usaha': 'Skala Usaha', 'Jenis Usaha / KBLI': 'Jenis Usaha / KBLI', 'Produk Utama': 'Produk Utama', 'Jumlah Tenaga Kerja (Orang)': 'Jumlah Tenaga Kerja (Orang)', 'Status Perizinan Lingkungan': 'Status Perizinan Lingkungan', 'Jumlah Tenaga Kerja': 'Jumlah Tenaga Kerja', 'Kapasitas Operasional': 'Kapasitas Operasional', 'Jam Operasional': 'Jam Operasional', 'Jenis Limbah Cair Yang Dihasilkan': 'Jenis Limbah Cair Yang Dihasilkan', 'Perkiraan Volume Limbah Cair (m3/ hari)': 'Perkiraan Volume Limbah Cair (m3/ hari)', 'Sumber Limbah Cair': 'Sumber Limbah Cair', 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?': 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?', 'Metode Pengolahan Limbah': 'Metode Pengolahan Limbah', 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?': 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?', 'Lokasi Pembuangan Akhir  Limbah Cair': 'Lokasi Pembuangan Akhir  Limbah Cair', 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify': 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify', 'Frekuensi Pemeriksaan Instalasi Limbah Cair': 'Frekuensi Pemeriksaan Instalasi Limbah Cair', 'Visual Limbah Cair': 'Visual Limbah Cair', 'Foto Tampak Depan Lokasi (1)': 'Foto Tampak Depan Lokasi (1)', 'Foto IPAL / Aliran Limbah': 'Foto IPAL / Aliran Limbah', 'Foto Aktivitas Produksi': 'Foto Aktivitas Produksi', 'Jumlah Keseluruhan Rumah': 'Jumlah Keseluruhan Rumah', 'Jumlah Rumah Penerima Manfaat': 'Jumlah Rumah Penerima Manfaat', 'Tahun Pertama Beroperasi': 'Tahun Pertama Beroperasi', 'Kapasitas Desain Terpasang (m3/ hari)': 'Kapasitas Desain Terpasang (m3/ hari)', 'Kapasitas Terpakai (m3/ hari)': 'Kapasitas Terpakai (m3/ hari)', 'Kapasitas Tidak Terpakai (m3/ hari)': 'Kapasitas Tidak Terpakai (m3/ hari)', 'Status Keberfungsian': 'Status Keberfungsian', 'Foto Tampak Depan Lokasi (2)': 'Foto Tampak Depan Lokasi (2)', 'Foto Aktifitas Kegiatan': 'Foto Aktifitas Kegiatan', 'Foto IPAL': 'Foto IPAL', });
lyr_SPPL_2.set('fieldAliases', {'Deployment': 'Deployment', 'Enumerator': 'Enumerator', 'Status': 'Status', 'Response Code': 'Response Code', 'Drafted On': 'Drafted On', 'Submitted On': 'Submitted On', 'Draft Name': 'Draft Name', 'Last Modified On': 'Last Modified On', 'Last Modified By': 'Last Modified By', 'Approval Level': 'Approval Level', 'Rejection message': 'Rejection message', 'Number of Rejections': 'Number of Rejections', 'Number of Edits': 'Number of Edits', 'IP Address': 'IP Address', 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi': 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi', 'Nama Pemilik / Penanggung Jawab': 'Nama Pemilik / Penanggung Jawab', 'Alamat Lengkap': 'Alamat Lengkap', 'Kecamatan': 'Kecamatan', 'Desa/ Kelurahan': 'Desa/ Kelurahan', 'Koordinat Lokasi (GPS) (latitude)': 'Koordinat Lokasi (GPS) (latitude)', 'Koordinat Lokasi (GPS) (longitude)': 'Koordinat Lokasi (GPS) (longitude)', 'Koordinat Lokasi (GPS) (method)': 'Koordinat Lokasi (GPS) (method)', 'Koordinat Lokasi (GPS) (administrative region)': 'Koordinat Lokasi (GPS) (administrative region)', 'Koordinat Lokasi (GPS) (accuracy)': 'Koordinat Lokasi (GPS) (accuracy)', 'Koordinat Lokasi (GPS) (altitude)': 'Koordinat Lokasi (GPS) (altitude)', 'Tanggal Survei': 'Tanggal Survei', 'Petugas Survei': 'Petugas Survei', 'Skala Usaha': 'Skala Usaha', 'Jenis Usaha / KBLI': 'Jenis Usaha / KBLI', 'Produk Utama': 'Produk Utama', 'Jumlah Tenaga Kerja (Orang)': 'Jumlah Tenaga Kerja (Orang)', 'Status Perizinan Lingkungan': 'Status Perizinan Lingkungan', 'Jumlah Tenaga Kerja': 'Jumlah Tenaga Kerja', 'Kapasitas Operasional': 'Kapasitas Operasional', 'Jam Operasional': 'Jam Operasional', 'Jenis Limbah Cair Yang Dihasilkan': 'Jenis Limbah Cair Yang Dihasilkan', 'Perkiraan Volume Limbah Cair (m3/ hari)': 'Perkiraan Volume Limbah Cair (m3/ hari)', 'Sumber Limbah Cair': 'Sumber Limbah Cair', 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?': 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?', 'Metode Pengolahan Limbah': 'Metode Pengolahan Limbah', 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?': 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?', 'Lokasi Pembuangan Akhir  Limbah Cair': 'Lokasi Pembuangan Akhir  Limbah Cair', 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify': 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify', 'Frekuensi Pemeriksaan Instalasi Limbah Cair': 'Frekuensi Pemeriksaan Instalasi Limbah Cair', 'Visual Limbah Cair': 'Visual Limbah Cair', 'Foto Tampak Depan Lokasi (1)': 'Foto Tampak Depan Lokasi (1)', 'Foto IPAL / Aliran Limbah': 'Foto IPAL / Aliran Limbah', 'Foto Aktivitas Produksi': 'Foto Aktivitas Produksi', 'Jumlah Keseluruhan Rumah': 'Jumlah Keseluruhan Rumah', 'Jumlah Rumah Penerima Manfaat': 'Jumlah Rumah Penerima Manfaat', 'Tahun Pertama Beroperasi': 'Tahun Pertama Beroperasi', 'Kapasitas Desain Terpasang (m3/ hari)': 'Kapasitas Desain Terpasang (m3/ hari)', 'Kapasitas Terpakai (m3/ hari)': 'Kapasitas Terpakai (m3/ hari)', 'Kapasitas Tidak Terpakai (m3/ hari)': 'Kapasitas Tidak Terpakai (m3/ hari)', 'Status Keberfungsian': 'Status Keberfungsian', 'Foto Tampak Depan Lokasi (2)': 'Foto Tampak Depan Lokasi (2)', 'Foto Aktifitas Kegiatan': 'Foto Aktifitas Kegiatan', 'Foto IPAL': 'Foto IPAL', });
lyr_SPALDT_3.set('fieldAliases', {'Deployment': 'Deployment', 'Enumerator': 'Enumerator', 'Status': 'Status', 'Response Code': 'Response Code', 'Drafted On': 'Drafted On', 'Submitted On': 'Submitted On', 'Draft Name': 'Draft Name', 'Last Modified On': 'Last Modified On', 'Last Modified By': 'Last Modified By', 'Approval Level': 'Approval Level', 'Rejection message': 'Rejection message', 'Number of Rejections': 'Number of Rejections', 'Number of Edits': 'Number of Edits', 'IP Address': 'IP Address', 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi': 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi', 'Nama Pemilik / Penanggung Jawab': 'Nama Pemilik / Penanggung Jawab', 'Alamat Lengkap': 'Alamat Lengkap', 'Kecamatan': 'Kecamatan', 'Desa/ Kelurahan': 'Desa/ Kelurahan', 'Koordinat Lokasi (GPS) (latitude)': 'Koordinat Lokasi (GPS) (latitude)', 'Koordinat Lokasi (GPS) (longitude)': 'Koordinat Lokasi (GPS) (longitude)', 'Koordinat Lokasi (GPS) (method)': 'Koordinat Lokasi (GPS) (method)', 'Koordinat Lokasi (GPS) (administrative region)': 'Koordinat Lokasi (GPS) (administrative region)', 'Koordinat Lokasi (GPS) (accuracy)': 'Koordinat Lokasi (GPS) (accuracy)', 'Koordinat Lokasi (GPS) (altitude)': 'Koordinat Lokasi (GPS) (altitude)', 'Tanggal Survei': 'Tanggal Survei', 'Petugas Survei': 'Petugas Survei', 'Skala Usaha': 'Skala Usaha', 'Jenis Usaha / KBLI': 'Jenis Usaha / KBLI', 'Produk Utama': 'Produk Utama', 'Jumlah Tenaga Kerja (Orang)': 'Jumlah Tenaga Kerja (Orang)', 'Status Perizinan Lingkungan': 'Status Perizinan Lingkungan', 'Jumlah Tenaga Kerja': 'Jumlah Tenaga Kerja', 'Kapasitas Operasional': 'Kapasitas Operasional', 'Jam Operasional': 'Jam Operasional', 'Jenis Limbah Cair Yang Dihasilkan': 'Jenis Limbah Cair Yang Dihasilkan', 'Perkiraan Volume Limbah Cair (m3/ hari)': 'Perkiraan Volume Limbah Cair (m3/ hari)', 'Sumber Limbah Cair': 'Sumber Limbah Cair', 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?': 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?', 'Metode Pengolahan Limbah': 'Metode Pengolahan Limbah', 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?': 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?', 'Lokasi Pembuangan Akhir  Limbah Cair': 'Lokasi Pembuangan Akhir  Limbah Cair', 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify': 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify', 'Frekuensi Pemeriksaan Instalasi Limbah Cair': 'Frekuensi Pemeriksaan Instalasi Limbah Cair', 'Visual Limbah Cair': 'Visual Limbah Cair', 'Foto Tampak Depan Lokasi (1)': 'Foto Tampak Depan Lokasi (1)', 'Foto IPAL / Aliran Limbah': 'Foto IPAL / Aliran Limbah', 'Foto Aktivitas Produksi': 'Foto Aktivitas Produksi', 'Jumlah Keseluruhan Rumah': 'Jumlah Keseluruhan Rumah', 'Jumlah Rumah Penerima Manfaat': 'Jumlah Rumah Penerima Manfaat', 'Tahun Pertama Beroperasi': 'Tahun Pertama Beroperasi', 'Kapasitas Desain Terpasang (m3/ hari)': 'Kapasitas Desain Terpasang (m3/ hari)', 'Kapasitas Terpakai (m3/ hari)': 'Kapasitas Terpakai (m3/ hari)', 'Kapasitas Tidak Terpakai (m3/ hari)': 'Kapasitas Tidak Terpakai (m3/ hari)', 'Status Keberfungsian': 'Status Keberfungsian', 'Foto Tampak Depan Lokasi (2)': 'Foto Tampak Depan Lokasi (2)', 'Foto Aktifitas Kegiatan': 'Foto Aktifitas Kegiatan', 'Foto IPAL': 'Foto IPAL', });
lyr_SPPL_MultiRingBuffer_4.set('fieldAliases', {'mrb_dist': 'mrb_dist', });
lyr_SPALDT_MultiRingBuffer_5.set('fieldAliases', {'mrb_dist': 'mrb_dist', });
lyr_UKLUPL_MultiRingBuffer_6.set('fieldAliases', {'mrb_dist': 'mrb_dist', });
lyr_SUNGAI_LN_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KETERANGAN': 'KETERANGAN', 'tahun': 'tahun', 'Sumber_Dat': 'Sumber_Dat', 'Panjang': 'Panjang', 'sungai': 'sungai', 'Fungsi': 'Fungsi', });
lyr_BatasAdministrasi_8.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'Sumber': 'Sumber', 'Luas': 'Luas', 'DESA': 'DESA', 'KECAMATAN': 'KECAMATAN', 'KABUPATEN': 'KABUPATEN', });
lyr_BatasKabupaten_9.set('fieldAliases', {'Id': 'Id', 'Kecamatan': 'Kecamatan', 'Luas': 'Luas', 'ORIG_FID': 'ORIG_FID', });
lyr_KecamatanTemanggung_10.set('fieldAliases', {'id': 'id', });
lyr_UKLUPL_1.set('fieldImages', {'Deployment': '', 'Enumerator': '', 'Status': '', 'Response Code': '', 'Drafted On': '', 'Submitted On': '', 'Draft Name': '', 'Last Modified On': '', 'Last Modified By': '', 'Approval Level': '', 'Rejection message': '', 'Number of Rejections': '', 'Number of Edits': '', 'IP Address': '', 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi': '', 'Nama Pemilik / Penanggung Jawab': '', 'Alamat Lengkap': '', 'Kecamatan': '', 'Desa/ Kelurahan': '', 'Koordinat Lokasi (GPS) (latitude)': '', 'Koordinat Lokasi (GPS) (longitude)': '', 'Koordinat Lokasi (GPS) (method)': '', 'Koordinat Lokasi (GPS) (administrative region)': '', 'Koordinat Lokasi (GPS) (accuracy)': '', 'Koordinat Lokasi (GPS) (altitude)': '', 'Tanggal Survei': '', 'Petugas Survei': '', 'Skala Usaha': '', 'Jenis Usaha / KBLI': '', 'Produk Utama': '', 'Jumlah Tenaga Kerja (Orang)': '', 'Status Perizinan Lingkungan': '', 'Jumlah Tenaga Kerja': '', 'Kapasitas Operasional': '', 'Jam Operasional': '', 'Jenis Limbah Cair Yang Dihasilkan': '', 'Perkiraan Volume Limbah Cair (m3/ hari)': '', 'Sumber Limbah Cair': '', 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?': '', 'Metode Pengolahan Limbah': '', 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?': '', 'Lokasi Pembuangan Akhir  Limbah Cair': '', 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify': '', 'Frekuensi Pemeriksaan Instalasi Limbah Cair': '', 'Visual Limbah Cair': '', 'Foto Tampak Depan Lokasi (1)': '', 'Foto IPAL / Aliran Limbah': '', 'Foto Aktivitas Produksi': '', 'Jumlah Keseluruhan Rumah': '', 'Jumlah Rumah Penerima Manfaat': '', 'Tahun Pertama Beroperasi': '', 'Kapasitas Desain Terpasang (m3/ hari)': '', 'Kapasitas Terpakai (m3/ hari)': '', 'Kapasitas Tidak Terpakai (m3/ hari)': '', 'Status Keberfungsian': '', 'Foto Tampak Depan Lokasi (2)': '', 'Foto Aktifitas Kegiatan': '', 'Foto IPAL': '', });
lyr_SPPL_2.set('fieldImages', {'Deployment': '', 'Enumerator': '', 'Status': '', 'Response Code': '', 'Drafted On': '', 'Submitted On': '', 'Draft Name': '', 'Last Modified On': '', 'Last Modified By': '', 'Approval Level': '', 'Rejection message': '', 'Number of Rejections': '', 'Number of Edits': '', 'IP Address': '', 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi': '', 'Nama Pemilik / Penanggung Jawab': '', 'Alamat Lengkap': '', 'Kecamatan': '', 'Desa/ Kelurahan': '', 'Koordinat Lokasi (GPS) (latitude)': '', 'Koordinat Lokasi (GPS) (longitude)': '', 'Koordinat Lokasi (GPS) (method)': '', 'Koordinat Lokasi (GPS) (administrative region)': '', 'Koordinat Lokasi (GPS) (accuracy)': '', 'Koordinat Lokasi (GPS) (altitude)': '', 'Tanggal Survei': '', 'Petugas Survei': '', 'Skala Usaha': '', 'Jenis Usaha / KBLI': '', 'Produk Utama': '', 'Jumlah Tenaga Kerja (Orang)': '', 'Status Perizinan Lingkungan': '', 'Jumlah Tenaga Kerja': '', 'Kapasitas Operasional': '', 'Jam Operasional': '', 'Jenis Limbah Cair Yang Dihasilkan': '', 'Perkiraan Volume Limbah Cair (m3/ hari)': '', 'Sumber Limbah Cair': '', 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?': '', 'Metode Pengolahan Limbah': '', 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?': '', 'Lokasi Pembuangan Akhir  Limbah Cair': '', 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify': '', 'Frekuensi Pemeriksaan Instalasi Limbah Cair': '', 'Visual Limbah Cair': '', 'Foto Tampak Depan Lokasi (1)': '', 'Foto IPAL / Aliran Limbah': '', 'Foto Aktivitas Produksi': '', 'Jumlah Keseluruhan Rumah': '', 'Jumlah Rumah Penerima Manfaat': '', 'Tahun Pertama Beroperasi': '', 'Kapasitas Desain Terpasang (m3/ hari)': '', 'Kapasitas Terpakai (m3/ hari)': '', 'Kapasitas Tidak Terpakai (m3/ hari)': '', 'Status Keberfungsian': '', 'Foto Tampak Depan Lokasi (2)': '', 'Foto Aktifitas Kegiatan': '', 'Foto IPAL': '', });
lyr_SPALDT_3.set('fieldImages', {'Deployment': '', 'Enumerator': '', 'Status': '', 'Response Code': '', 'Drafted On': '', 'Submitted On': '', 'Draft Name': '', 'Last Modified On': '', 'Last Modified By': '', 'Approval Level': '', 'Rejection message': '', 'Number of Rejections': '', 'Number of Edits': '', 'IP Address': '', 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi': '', 'Nama Pemilik / Penanggung Jawab': '', 'Alamat Lengkap': '', 'Kecamatan': '', 'Desa/ Kelurahan': '', 'Koordinat Lokasi (GPS) (latitude)': '', 'Koordinat Lokasi (GPS) (longitude)': '', 'Koordinat Lokasi (GPS) (method)': '', 'Koordinat Lokasi (GPS) (administrative region)': '', 'Koordinat Lokasi (GPS) (accuracy)': '', 'Koordinat Lokasi (GPS) (altitude)': '', 'Tanggal Survei': '', 'Petugas Survei': '', 'Skala Usaha': '', 'Jenis Usaha / KBLI': '', 'Produk Utama': '', 'Jumlah Tenaga Kerja (Orang)': '', 'Status Perizinan Lingkungan': '', 'Jumlah Tenaga Kerja': '', 'Kapasitas Operasional': '', 'Jam Operasional': '', 'Jenis Limbah Cair Yang Dihasilkan': '', 'Perkiraan Volume Limbah Cair (m3/ hari)': '', 'Sumber Limbah Cair': '', 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?': '', 'Metode Pengolahan Limbah': '', 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?': '', 'Lokasi Pembuangan Akhir  Limbah Cair': '', 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify': '', 'Frekuensi Pemeriksaan Instalasi Limbah Cair': '', 'Visual Limbah Cair': '', 'Foto Tampak Depan Lokasi (1)': '', 'Foto IPAL / Aliran Limbah': '', 'Foto Aktivitas Produksi': '', 'Jumlah Keseluruhan Rumah': '', 'Jumlah Rumah Penerima Manfaat': '', 'Tahun Pertama Beroperasi': '', 'Kapasitas Desain Terpasang (m3/ hari)': '', 'Kapasitas Terpakai (m3/ hari)': '', 'Kapasitas Tidak Terpakai (m3/ hari)': '', 'Status Keberfungsian': '', 'Foto Tampak Depan Lokasi (2)': '', 'Foto Aktifitas Kegiatan': '', 'Foto IPAL': '', });
lyr_SPPL_MultiRingBuffer_4.set('fieldImages', {'mrb_dist': '', });
lyr_SPALDT_MultiRingBuffer_5.set('fieldImages', {'mrb_dist': '', });
lyr_UKLUPL_MultiRingBuffer_6.set('fieldImages', {'mrb_dist': '', });
lyr_SUNGAI_LN_7.set('fieldImages', {'OBJECTID': '', 'KETERANGAN': '', 'tahun': '', 'Sumber_Dat': '', 'Panjang': '', 'sungai': '', 'Fungsi': '', });
lyr_BatasAdministrasi_8.set('fieldImages', {'OBJECTID_1': '', 'OBJECTID': '', 'Sumber': '', 'Luas': '', 'DESA': '', 'KECAMATAN': '', 'KABUPATEN': '', });
lyr_BatasKabupaten_9.set('fieldImages', {'Id': '', 'Kecamatan': '', 'Luas': '', 'ORIG_FID': '', });
lyr_KecamatanTemanggung_10.set('fieldImages', {'id': '', });
lyr_UKLUPL_1.set('fieldLabels', {'Deployment': 'no label', 'Enumerator': 'no label', 'Status': 'no label', 'Response Code': 'no label', 'Drafted On': 'no label', 'Submitted On': 'no label', 'Draft Name': 'no label', 'Last Modified On': 'no label', 'Last Modified By': 'no label', 'Approval Level': 'no label', 'Rejection message': 'no label', 'Number of Rejections': 'no label', 'Number of Edits': 'no label', 'IP Address': 'no label', 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi': 'no label', 'Nama Pemilik / Penanggung Jawab': 'no label', 'Alamat Lengkap': 'no label', 'Kecamatan': 'no label', 'Desa/ Kelurahan': 'no label', 'Koordinat Lokasi (GPS) (latitude)': 'no label', 'Koordinat Lokasi (GPS) (longitude)': 'no label', 'Koordinat Lokasi (GPS) (method)': 'no label', 'Koordinat Lokasi (GPS) (administrative region)': 'no label', 'Koordinat Lokasi (GPS) (accuracy)': 'no label', 'Koordinat Lokasi (GPS) (altitude)': 'no label', 'Tanggal Survei': 'no label', 'Petugas Survei': 'no label', 'Skala Usaha': 'no label', 'Jenis Usaha / KBLI': 'no label', 'Produk Utama': 'no label', 'Jumlah Tenaga Kerja (Orang)': 'no label', 'Status Perizinan Lingkungan': 'no label', 'Jumlah Tenaga Kerja': 'no label', 'Kapasitas Operasional': 'no label', 'Jam Operasional': 'no label', 'Jenis Limbah Cair Yang Dihasilkan': 'no label', 'Perkiraan Volume Limbah Cair (m3/ hari)': 'no label', 'Sumber Limbah Cair': 'no label', 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?': 'no label', 'Metode Pengolahan Limbah': 'no label', 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?': 'no label', 'Lokasi Pembuangan Akhir  Limbah Cair': 'no label', 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify': 'no label', 'Frekuensi Pemeriksaan Instalasi Limbah Cair': 'no label', 'Visual Limbah Cair': 'no label', 'Foto Tampak Depan Lokasi (1)': 'no label', 'Foto IPAL / Aliran Limbah': 'no label', 'Foto Aktivitas Produksi': 'no label', 'Jumlah Keseluruhan Rumah': 'no label', 'Jumlah Rumah Penerima Manfaat': 'no label', 'Tahun Pertama Beroperasi': 'no label', 'Kapasitas Desain Terpasang (m3/ hari)': 'no label', 'Kapasitas Terpakai (m3/ hari)': 'no label', 'Kapasitas Tidak Terpakai (m3/ hari)': 'no label', 'Status Keberfungsian': 'no label', 'Foto Tampak Depan Lokasi (2)': 'no label', 'Foto Aktifitas Kegiatan': 'no label', 'Foto IPAL': 'no label', });
lyr_SPPL_2.set('fieldLabels', {'Deployment': 'no label', 'Enumerator': 'no label', 'Status': 'no label', 'Response Code': 'no label', 'Drafted On': 'no label', 'Submitted On': 'no label', 'Draft Name': 'no label', 'Last Modified On': 'no label', 'Last Modified By': 'no label', 'Approval Level': 'no label', 'Rejection message': 'no label', 'Number of Rejections': 'no label', 'Number of Edits': 'no label', 'IP Address': 'no label', 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi': 'no label', 'Nama Pemilik / Penanggung Jawab': 'no label', 'Alamat Lengkap': 'no label', 'Kecamatan': 'no label', 'Desa/ Kelurahan': 'no label', 'Koordinat Lokasi (GPS) (latitude)': 'no label', 'Koordinat Lokasi (GPS) (longitude)': 'no label', 'Koordinat Lokasi (GPS) (method)': 'no label', 'Koordinat Lokasi (GPS) (administrative region)': 'no label', 'Koordinat Lokasi (GPS) (accuracy)': 'no label', 'Koordinat Lokasi (GPS) (altitude)': 'no label', 'Tanggal Survei': 'no label', 'Petugas Survei': 'no label', 'Skala Usaha': 'no label', 'Jenis Usaha / KBLI': 'no label', 'Produk Utama': 'no label', 'Jumlah Tenaga Kerja (Orang)': 'no label', 'Status Perizinan Lingkungan': 'no label', 'Jumlah Tenaga Kerja': 'no label', 'Kapasitas Operasional': 'no label', 'Jam Operasional': 'no label', 'Jenis Limbah Cair Yang Dihasilkan': 'no label', 'Perkiraan Volume Limbah Cair (m3/ hari)': 'no label', 'Sumber Limbah Cair': 'no label', 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?': 'no label', 'Metode Pengolahan Limbah': 'no label', 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?': 'no label', 'Lokasi Pembuangan Akhir  Limbah Cair': 'no label', 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify': 'no label', 'Frekuensi Pemeriksaan Instalasi Limbah Cair': 'no label', 'Visual Limbah Cair': 'no label', 'Foto Tampak Depan Lokasi (1)': 'no label', 'Foto IPAL / Aliran Limbah': 'no label', 'Foto Aktivitas Produksi': 'no label', 'Jumlah Keseluruhan Rumah': 'no label', 'Jumlah Rumah Penerima Manfaat': 'no label', 'Tahun Pertama Beroperasi': 'no label', 'Kapasitas Desain Terpasang (m3/ hari)': 'no label', 'Kapasitas Terpakai (m3/ hari)': 'no label', 'Kapasitas Tidak Terpakai (m3/ hari)': 'no label', 'Status Keberfungsian': 'no label', 'Foto Tampak Depan Lokasi (2)': 'no label', 'Foto Aktifitas Kegiatan': 'no label', 'Foto IPAL': 'no label', });
lyr_SPALDT_3.set('fieldLabels', {'Deployment': 'no label', 'Enumerator': 'no label', 'Status': 'no label', 'Response Code': 'no label', 'Drafted On': 'no label', 'Submitted On': 'no label', 'Draft Name': 'no label', 'Last Modified On': 'no label', 'Last Modified By': 'no label', 'Approval Level': 'no label', 'Rejection message': 'no label', 'Number of Rejections': 'no label', 'Number of Edits': 'no label', 'IP Address': 'no label', 'Nama Industri / Usaha/ Kelompok Swadaya Masyarakat (KSM) /Instansi': 'no label', 'Nama Pemilik / Penanggung Jawab': 'no label', 'Alamat Lengkap': 'no label', 'Kecamatan': 'no label', 'Desa/ Kelurahan': 'no label', 'Koordinat Lokasi (GPS) (latitude)': 'no label', 'Koordinat Lokasi (GPS) (longitude)': 'no label', 'Koordinat Lokasi (GPS) (method)': 'no label', 'Koordinat Lokasi (GPS) (administrative region)': 'no label', 'Koordinat Lokasi (GPS) (accuracy)': 'no label', 'Koordinat Lokasi (GPS) (altitude)': 'no label', 'Tanggal Survei': 'no label', 'Petugas Survei': 'no label', 'Skala Usaha': 'no label', 'Jenis Usaha / KBLI': 'no label', 'Produk Utama': 'no label', 'Jumlah Tenaga Kerja (Orang)': 'no label', 'Status Perizinan Lingkungan': 'no label', 'Jumlah Tenaga Kerja': 'no label', 'Kapasitas Operasional': 'no label', 'Jam Operasional': 'no label', 'Jenis Limbah Cair Yang Dihasilkan': 'no label', 'Perkiraan Volume Limbah Cair (m3/ hari)': 'no label', 'Sumber Limbah Cair': 'no label', 'Apakah Memiliki Instalasi Pengolahan Air Limbah (IPAL)?': 'no label', 'Metode Pengolahan Limbah': 'no label', 'Apakah Limbah Cair Dibuang  Langsung Ke Lingkungan?': 'no label', 'Lokasi Pembuangan Akhir  Limbah Cair': 'no label', 'Lokasi Pembuangan Akhir  Limbah Cair  (Lainnya) - specify': 'no label', 'Frekuensi Pemeriksaan Instalasi Limbah Cair': 'no label', 'Visual Limbah Cair': 'no label', 'Foto Tampak Depan Lokasi (1)': 'no label', 'Foto IPAL / Aliran Limbah': 'no label', 'Foto Aktivitas Produksi': 'no label', 'Jumlah Keseluruhan Rumah': 'no label', 'Jumlah Rumah Penerima Manfaat': 'no label', 'Tahun Pertama Beroperasi': 'no label', 'Kapasitas Desain Terpasang (m3/ hari)': 'no label', 'Kapasitas Terpakai (m3/ hari)': 'no label', 'Kapasitas Tidak Terpakai (m3/ hari)': 'no label', 'Status Keberfungsian': 'no label', 'Foto Tampak Depan Lokasi (2)': 'no label', 'Foto Aktifitas Kegiatan': 'no label', 'Foto IPAL': 'no label', });
lyr_SPPL_MultiRingBuffer_4.set('fieldLabels', {'mrb_dist': 'no label', });
lyr_SPALDT_MultiRingBuffer_5.set('fieldLabels', {'mrb_dist': 'no label', });
lyr_UKLUPL_MultiRingBuffer_6.set('fieldLabels', {'mrb_dist': 'no label', });
lyr_SUNGAI_LN_7.set('fieldLabels', {'OBJECTID': 'no label', 'KETERANGAN': 'no label', 'tahun': 'no label', 'Sumber_Dat': 'no label', 'Panjang': 'no label', 'sungai': 'no label', 'Fungsi': 'no label', });
lyr_BatasAdministrasi_8.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'Sumber': 'no label', 'Luas': 'no label', 'DESA': 'no label', 'KECAMATAN': 'no label', 'KABUPATEN': 'no label', });
lyr_BatasKabupaten_9.set('fieldLabels', {'Id': 'no label', 'Kecamatan': 'no label', 'Luas': 'no label', 'ORIG_FID': 'no label', });
lyr_KecamatanTemanggung_10.set('fieldLabels', {'id': 'no label', });
lyr_KecamatanTemanggung_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});