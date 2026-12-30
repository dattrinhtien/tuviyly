# -*- coding: utf-8 -*-
"""
(c) 2016 doanguyen <dungnv2410@gmail.com>.
"""

import datetime
import math
from lasotuvi.Lich_HND import S2L, L2S, jdFromDate


thienCan = [
    {
        "id": 0,
        "chuCaiDau": None,
        "tenCan": None,
        "nguHanh": None,
        "nguHanhID": None,
        "vitriDiaBan": None,
        'amDuong': None
    },
    {
        "id": 1,
        "chuCaiDau": "G",
        "tenCan": "Giáp",
        "nguHanh": "M",
        "nguHanhID": 2,
        "vitriDiaBan": 3,
        'amDuong': 1
    },
    {
        "id": 2,
        "chuCaiDau": "A",
        "tenCan": "Ất",
        "nguHanh": "M",
        "nguHanhID": 2,
        "vitriDiaBan": 4,
        'amDuong': -1
    },
    {
        "id": 3,
        "chuCaiDau": "B",
        "tenCan": "Bính",
        "nguHanh": "H",
        "nguHanhID": 4,
        "vitriDiaBan": 6,
        'amDuong': 1
    },
    {
        "id": 4,
        "chuCaiDau": "D",
        "tenCan": "Đinh",
        "nguHanh": "H",
        "nguHanhID": 4,
        "vitriDiaBan": 7,
        'amDuong': -1
    },
    {
        "id": 5,
        "chuCaiDau": "M",
        "tenCan": "Mậu",
        "nguHanh": "O",
        "nguHanhID": 5,
        "vitriDiaBan": 6,
        'amDuong': 1
    },
    {
        "id": 6,
        "chuCaiDau": "K",
        "tenCan": "Kỷ",
        "nguHanh": "O",
        "nguHanhID": 5,
        "vitriDiaBan": 7,
        'amDuong': -1
    },
    {
        "id": 7,
        "chuCaiDau": "C",
        "tenCan": "Canh",
        "nguHanh": "K",
        "nguHanhID": 1,
        "vitriDiaBan": 9,
        'amDuong': 1
    },
    {
        "id": 8,
        "chuCaiDau": "T",
        "tenCan": "Tân",
        "nguHanh": "K",
        "nguHanhID": 1,
        "vitriDiaBan": 10,
        'amDuong': -1
    },
    {
        "id": 9,
        "chuCaiDau": "N",
        "tenCan": "Nhâm",
        "nguHanh": "T",
        "nguHanhID": 3,
        "vitriDiaBan": 12,
        'amDuong': 1
    },
    {
        "id": 10,
        "chuCaiDau": "Q",
        "tenCan": "Quý",
        "nguHanh": "T",
        "nguHanhID": 3,
        "vitriDiaBan": 1,
        'amDuong': -1
    },
]


diaChi = [
    {
        "id": 0,
        "tenChi": "Hem có",
        "tenHanh": ":D",
        "amDuong": 0
    },
    {
        "id": 1,
        "tenChi": "Tý",
        "tenHanh": "T",
        "menhChu": "Tham lang",
        "thanChu": "Linh tinh",
        "amDuong": 1
    },
    {
        "id": 2,
        "tenChi": "Sửu",
        "tenHanh": "O",
        "menhChu": "Cự môn",
        "thanChu": "Thiên tướng",
        "amDuong": -1
    },
    {
        "id": 3,
        "tenChi": "Dần",
        "tenHanh": "M",
        "menhChu": "Lộc tồn",
        "thanChu": "Thiên lương",
        "amDuong": 1
    },
    {
        "id": 4,
        "tenChi": "Mão",
        "tenHanh": "M",
        "menhChu": "Văn khúc",
        "thanChu": "Thiên đồng",
        "amDuong": -1
    },
    {
        "id": 5,
        "tenChi": "Thìn",
        "tenHanh": "O",
        "menhChu": "Liêm trinh",
        "thanChu": "Văn xương",
        "amDuong": 1
    },
    {
        "id": 6,
        "tenChi": "Tỵ",
        "tenHanh": "H",
        "menhChu": "Vũ khúc",
        "thanChu": "Thiên cơ",
        "amDuong": -1
    },
    {
        "id": 7,
        "tenChi": "Ngọ",
        "tenHanh": "H",
        "menhChu": "Phá quân",
        "thanChu": "Hỏa tinh",
        "amDuong": 1
    },
    {
        "id": 8,
        "tenChi": "Mùi",
        "tenHanh": "O",
        "menhChu": "Vũ khúc",
        "thanChu": "Thiên tướng",
        "amDuong": -1
    },
    {
        "id": 9,
        "tenChi": "Thân",
        "tenHanh": "K",
        "menhChu": "Liêm trinh",
        "thanChu": "Thiên lương",
        "amDuong": 1
    },
    {
        "id": 10,
        "tenChi": "Dậu",
        "tenHanh": "K",
        "menhChu": "Văn khúc",
        "thanChu": "Thiên đồng",
        "amDuong": -1
    },
    {
        "id": 11,
        "tenChi": "Tuất",
        "tenHanh": "O",
        "menhChu": "Lộc tồn",
        "thanChu": "Văn xương",
        "amDuong": 1
    },
    {
        "id": 12,
        "tenChi": "Hợi",
        "tenHanh": "T",
        "menhChu": "Cự môn",
        "thanChu": "Thiên cơ",
        "amDuong": -1
    }
]


def ngayThangNam(nn, tt, nnnn, duongLich=True, timeZone=7):
    """Summary

    Args:
        nn (TYPE): ngay
        tt (TYPE): thang
        nnnn (TYPE): nam
        duongLich (bool, optional): bool
        timeZone (int, optional): +7 Vietnam

    Returns:
        TYPE: Description

    Raises:
        Exception: Description
    """
    thangNhuan = 0
    # if nnnn > 1000 and nnnn < 3000 and nn > 0 and \
    if nn > 0 and \
       nn < 32 and tt < 13 and tt > 0:
        if duongLich is True:
            [nn, tt, nnnn, thangNhuan] = S2L(nn, tt, nnnn, timeZone=timeZone)
        return [nn, tt, nnnn, thangNhuan]
    else:
        raise Exception("Ngày, tháng, năm không chính xác.")


def canChiNgay(nn, tt, nnnn, duongLich=True, timeZone=7, thangNhuan=False):
    """Summary

    Args:
        nn (int): ngày
        tt (int): tháng
        nnnn (int): năm
        duongLich (bool, optional): True nếu là dương lịch, False âm lịch
        timeZone (int, optional): Múi giờ
        thangNhuan (bool, optional): Có phải là tháng nhuận không?

    Returns:
        TYPE: Description
    """
    if duongLich is False:
        [nn, tt, nnnn] = L2S(nn, tt, nnnn, thangNhuan, timeZone)
    jd = jdFromDate(nn, tt, nnnn)
    # print jd
    canNgay = (jd + 9) % 10 + 1
    chiNgay = (jd + 1) % 12 + 1
    return [canNgay, chiNgay]


def canChiGio(canNgay, gio):
    """Phần này có lẽ chưa cần thiết và sẽ bổ sung sau.

    Args:
        canNgay (int): Can của ngày cần xem, 1: Giáp, 2: Ất, 3: Bính,...
        gio (int): Chi của giờ, 1: Tý, 2: Sửu,...

    Returns:
        TYPE: Description
    """
    return False


def ngayThangNamCanChi(nn, tt, nnnn, duongLich=True, timeZone=7):
    """chuyển đổi năm, tháng âm/dương lịch sang Can, Chi trong tiếng Việt.
    Không tính đến can ngày vì phải chuyển đổi qua lịch Julius.

    Hàm tìm can ngày là hàm canChiNgay(nn, tt, nnnn, duongLich=True,\
                                    timeZone=7, thangNhuan=False)

    Args:
        nn (int): Ngày
        tt (int): Tháng
        nnnn (int): Năm

    Returns:
        TYPE: Description
    """
    if duongLich is True:
        [nn, tt, nnnn, thangNhuan] = \
            ngayThangNam(nn, tt, nnnn, timeZone=timeZone)
    # Can của tháng
    canThang = (nnnn * 12 + tt + 3) % 10 + 1
    # Can chi của năm
    canNamSinh = (nnnn + 6) % 10 + 1
    chiNam = (nnnn + 8) % 12 + 1

    return [canThang, canNamSinh, chiNam]


def nguHanh(tenHanh, school="dau_so"):
    """
    Args:
        tenHanh (string): Tên Hành trong ngũ hành, Kim hoặc K, Moc hoặc M,
        Thuy hoặc T, Hoa hoặc H, Tho hoặc O
        school (string): "dau_so" hoặc "lac_viet"

    Returns:
        Dictionary: ID của Hành, tên đầy đủ của Hành, số Cục của Hành
    """
    if tenHanh in ["Kim", "K"]:
        return {"id": 1, "tenHanh": "Kim", "cuc": 4, "tenCuc": "Kim tứ Cục",
                "css": "hanhKim"}
    elif tenHanh == "Moc" or tenHanh == "M":
        return {"id": 2, "tenHanh": "Mộc", "cuc": 3, "tenCuc": "Mộc tam Cục",
                "css": "hanhMoc"}
    elif tenHanh == "Thuy" or tenHanh == "T":
        if school == "lac_viet":
            return {"id": 3, "tenHanh": "Thủy", "cuc": 6, "tenCuc": "Thủy lục Cục",
                    "css": "hanhThuy"}
        return {"id": 3, "tenHanh": "Thủy", "cuc": 2, "tenCuc": "Thủy nhị Cục",
                "css": "hanhThuy"}
    elif tenHanh == "Hoa" or tenHanh == "H":
        if school == "lac_viet":
            return {"id": 4, "tenHanh": "Hỏa", "cuc": 2, "tenCuc": "Hỏa nhị Cục",
                    "css": "hanhHoa"}
        return {"id": 4, "tenHanh": "Hỏa", "cuc": 6, "tenCuc": "Hỏa lục Cục",
                "css": "hanhHoa"}
    elif tenHanh == "Tho" or tenHanh == "O":
        return {"id": 5, "tenHanh": "Thổ", "cuc": 5, "tenCuc": "Thổ ngũ Cục",
                "css": "hanhTho"}
    else:
        raise Exception(
            "Tên Hành phải thuộc Kim (K), Mộc (M), Thủy (T), \
             Hỏa (H) hoặc Thổ (O)")


def sinhKhac(hanh1, hanh2):
    """
    Args:
        hanh1 (TYPE): Description
        hanh2 (TYPE): Description

    Returns:
        TYPE: Description
    """
    matranSinhKhac = [
        [None, None, None, None, None, None],
        [None, 0, -1, 1, -1j, 1j],
        [None, -1j, 0, 1j, 1, -1],
        [None, 1j, 1, 0, -1, -1j],
        [None, -1, 1j, -1j, 0, 1],
        [None, 1, -1j, -1, 1j, 0]
    ]
    return matranSinhKhac[hanh1][hanh2]


def nguHanhNapAm(diaChi, thienCan, xuatBanMenh=False, school="dau_so"):
    """Sử dụng Ngũ Hành nạp âm để tính Hành của năm.
    - school="dau_so": Lục Thập Hoa Giáp truyền thống
    - school="lac_viet": Lạc Thư Hoa Giáp (hoán đổi 12 cặp Thủy <-> Hỏa)
    """
    banMenh = {
        "K1": "HẢI TRUNG KIM",
        "T1": "GIÁNG HẠ THỦY",
        "H1": "TÍCH LỊCH HỎA",
        "O1": "BÍCH THƯỢNG THỔ",
        "M1": "TANG ĐỐ MỘC",
        "T2": "ĐẠI KHÊ THỦY",
        "H2": "LƯ TRUNG HỎA",
        "O2": "THÀNH ĐẦU THỔ",
        "M2": "TÙNG BÁCH MỘC",
        "K2": "KIM BẠCH KIM",
        "H3": "PHÚC ĐĂNG HỎA" if school == "lac_viet" else "PHÚ ĐĂNG HỎA",
        "O3": "SA TRUNG THỔ",
        "M3": "ĐẠI LÂM MỘC",
        "K3": "BẠCH LẠP KIM",
        "T3": "TRƯỜNG LƯU THỦY",
        "K4": "SA TRUNG KIM",
        "T4": "THIÊN HÀ THỦY",
        "H4": "THIÊN THƯỢNG HỎA",
        "O4": "LỘ BÀNG THỔ",
        "M4": "DƯƠNG LIỄU MỘC",
        "T5": "TUYỀN TRUNG THỦY",
        "H5": "SƠN HẠ HỎA",
        "O5": "ĐẠI DỊCH THỔ" if school == "lac_viet" else "ĐẠI TRẠCH THỔ",
        "M5": "THẠCH LỰU MỘC",
        "K5": "KIẾM PHONG KIM",
        "H6": "SƠN ĐẦU HỎA",
        "O6": "ỐC THƯỢNG THỔ",
        "M6": "BÌNH ĐỊA MỘC",
        "K6": "THOA XUYẾN KIM" if school == "lac_viet" else "XOA XUYẾN KIM",
        "T6": "ĐẠI HẢI THỦY"
    }
    if school == "lac_viet":
        # Bảng Ngũ Hành Nạp Âm của Lạc Thư Hoa Giáp (đổi 12 cặp Thủy <-> Hỏa)
        matranNapAm = [
            [0, "G", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "N", "Q"],
            [1, "K1", False, "H2", False, "T3", False, "O1", False, "M1", False],
            [2, False, "K1", False, "H2", False, "T3", False, "O1", False, "M1"],
            [3, "H3", False, "T1", False, "O2", False, "M2", False, "K2", False],
            [4, False, "H3", False, "T1", False, "O2", False, "M2", False, "K2"],
            [5, "T2", False, "O3", False, "M3", False, "K3", False, "H1", False],
            [6, False, "T2", False, "O3", False, "M3", False, "K3", False, "H1"],
            [7, "K4", False, "H5", False, "T6", False, "O4", False, "M4", False],
            [8, False, "K4", False, "H5", False, "T6", False, "O4", False, "M4"],
            [9, "H6", False, "T4", False, "O5", False, "M5", False, "K5", False],
            [10, False, "H6", False, "T4", False, "O5", False, "M5", False, "K5"],
            [11, "T5", False, "O6", False, "M6", False, "K6", False, "H4", False],
            [12, False, "T5", False, "O6", False, "M6", False, "K6", False, "H4"]
        ]
    else:
        matranNapAm = [
            [0, "G", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "N", "Q"],
            [1, "K1", False, "T1", False, "H1", False, "O1", False, "M1", False],
            [2, False, "K1", False, "T1", False, "H1", False, "O1", False, "M1"],
            [3, "T2", False, "H2", False, "O2", False, "M2", False, "K2", False],
            [4, False, "T2", False, "H2", False, "O2", False, "M2", False, "K2"],
            [5, "H3", False, "O3", False, "M3", False, "K3", False, "T3", False],
            [6, False, "H3", False, "O3", False, "M3", False, "K3", False, "T3"],
            [7, "K4", False, "T4", False, "H4", False, "O4", False, "M4", False],
            [8, False, "K4", False, "T4", False, "H4", False, "O4", False, "M4"],
            [9, "T5", False, "H5", False, "O5", False, "M5", False, "K5", False],
            [10, False, "T5", False, "H5", False, "O5", False, "M5", False, "K5"],
            [11, "H6", False, "O6", False, "M6", False, "K6", False, "T6", False],
            [12, False, "H6", False, "O6", False, "M6", False, "K6", False, "T6"]
        ]
    try:
        nh = matranNapAm[diaChi][thienCan]
        if nh[0] in ["K", "M", "T", "H", "O"]:
            if xuatBanMenh is True:
                return banMenh[nh]
            else:
                return nh[0]
    except Exception:
        raise Exception(nguHanhNapAm.__doc__)


def dichCung(cungBanDau, *args):
    cungSauKhiDich = int(cungBanDau)
    for soCungDich in args:
        cungSauKhiDich += int(soCungDich)
    if cungSauKhiDich % 12 == 0:
        return 12
    return cungSauKhiDich % 12


def khoangCachCung(cung1, cung2, chieu=1):
    if chieu == 1:  # Con trai, chiều dương
        return (cung1 - cung2 + 12) % 12
    else:
        return (cung2 - cung1 + 12) % 12


def timCuc(viTriCungMenhTrenDiaBan, canNamSinh, school="dau_so"):
    canThangGieng = (canNamSinh * 2 + 1) % 10
    canThangMenh = ((viTriCungMenhTrenDiaBan - 3) % 12 + canThangGieng) % 10
    if canThangMenh == 0:
        canThangMenh = 10
    return nguHanhNapAm(viTriCungMenhTrenDiaBan, canThangMenh, school=school)


def timTuVi(cuc, ngaySinhAmLich):
    """Tìm vị trí của sao Tử vi

    Args:
        cuc (TYPE): Description
        ngaySinhAmLich (TYPE): Description

    Returns:
        TYPE: Description

    Raises:
        Exception: Description
    """
    cungDan = 3  # Vị trí cung Dần ban đầu là 3
    cucBanDau = cuc
    if cuc not in [2, 3, 4, 5, 6]:  # Tránh trường hợp infinite loop
        raise Exception("Số cục phải là 2, 3, 4, 5, 6")
    while cuc < ngaySinhAmLich:
        cuc += cucBanDau
        cungDan += 1  # Dịch vị trí cung Dần
    saiLech = cuc - ngaySinhAmLich
    if saiLech % 2 == 1:
        saiLech = -saiLech  # Nếu sai lệch là chẵn thì tiến, lẻ thì lùi
    return dichCung(cungDan, saiLech)


def timTrangSinh(cucSo, school="dau_so"):
    """Tìm vị trí của Tràng sinh.
    - dau_so (Tân Biên): Hỏa(6)->Dần(3), Kim(4)->Tỵ(6), Thủy(2) & Thổ(5)->Thân(9), Mộc(3)->Hợi(12)
    - lac_viet: Hỏa(2)->Dần(3), Thủy(6)->Thân(9), Kim(4) & Thổ(5)->Tỵ(6), Mộc(3)->Hợi(12)
    """
    if school == "lac_viet":
        if cucSo == 2:  # Hỏa nhị cục
            return 3  # Dần
        elif cucSo == 6:  # Thủy lục cục
            return 9  # Thân
        elif cucSo == 4 or cucSo == 5:  # Kim tứ cục, Thổ ngũ cục
            return 6  # Tỵ
        elif cucSo == 3:  # Mộc tam cục
            return 12  # Hợi
        else:
            raise Exception("Không tìm được cung an sao Trường sinh (Lạc Việt)")

    if cucSo == 6:  # Hỏa lục cục
        return 3  # Tràng sinh ở Dần
    elif cucSo == 4:  # Kim tứ cục
        return 6  # Tràng sinh ở Tỵ
    elif cucSo == 2 or cucSo == 5:  # Thủy nhị cục, Thổ ngũ cục
        return 9  # Tràng sinh ở Thân
    elif cucSo == 3:  # Mộc tam cục
        return 12  # Tràng sinh ở Hợi
    else:
        raise Exception("Không tìm được cung an sao Trường sinh")


def timHoaLinh(chiNamSinh, gioSinh, gioiTinh, amDuongNamSinh, school="dau_so"):
    """Khởi cung Hỏa Tinh - Linh Tinh.
    - dau_so (Tân Biên mục 8.6.3): Hợi Mão Mùi khởi Hỏa Tinh ở Dần (3)
    - lac_viet (Bộ Quy tắc mục C3): Hợi Mão Mùi khởi Hỏa Tinh ở Dậu (10)
    """
    if chiNamSinh in [3, 7, 11]:  # Dần, Ngọ, Tuất
        khoiCungHoaTinh = 2  # Sửu
        khoiCungLinhTinh = 4  # Mão
    elif chiNamSinh in [1, 5, 9]:  # Thân, Tý, Thìn
        khoiCungHoaTinh = 3  # Dần
        khoiCungLinhTinh = 11  # Tuất
    elif chiNamSinh in [6, 10, 2]:  # Tỵ, Dậu, Sửu
        khoiCungHoaTinh = 4  # Mão
        khoiCungLinhTinh = 11  # Tuất
    elif chiNamSinh in [12, 4, 8]:  # Hợi, Mão, Mùi
        khoiCungHoaTinh = 10 if school == "lac_viet" else 3  # Dậu (Lạc Việt) / Dần (Tân Biên)
        khoiCungLinhTinh = 11  # Tuất
    else:
        raise Exception("Không thể khởi cung tìm Hỏa-Linh")

    if (gioiTinh * amDuongNamSinh) == -1:
        viTriHoaTinh = dichCung(khoiCungHoaTinh + 1, (-1) * gioSinh)
        viTriLinhTinh = dichCung(khoiCungLinhTinh - 1, gioSinh)
    elif (gioiTinh * amDuongNamSinh) == 1:
        viTriHoaTinh = dichCung(khoiCungHoaTinh - 1, gioSinh)
        viTriLinhTinh = dichCung(khoiCungLinhTinh + 1, (-1) * gioSinh)

    return [viTriHoaTinh, viTriLinhTinh]


def timThienKhoiViet(canNam):
    """Bảng Thiên Khôi - Thiên Việt theo Tử Vi Đẩu Số Tân Biên (mục 8.10 tr.8)."""
    # Giáp/Mậu: Sửu-Mùi; Ất/Kỷ: Tý-Thân; Bính/Đinh: Hợi-Dậu; Canh/Tân: Ngọ-Dần; Nhâm/Quý: Mão-Tỵ
    bangKhoi = [None, 2, 1, 12, 12, 2, 1, 7, 7, 4, 4]
    bangViet = [None, 8, 9, 10, 10, 8, 9, 3, 3, 6, 6]
    try:
        return bangKhoi[canNam], bangViet[canNam]
    except Exception:
        raise Exception("Không tìm được vị trí Khôi-Việt")


def timThienKhoi(canNam):
    return timThienKhoiViet(canNam)[0]


def timThienQuanThienPhuc(canNam):
    # Giáp dương Nhâm khuyển Ất long nghi
    # Mậu thổ Canh chư Quý mã thượng
    # Kỳ nhân quý hiển khả tiên tri
    thienQuan = [None, 8, 5, 6, 3, 4, 10, 12, 10, 11, 7]

    # Giáp ái kim kê Ất ái hầu
    # Đinh chư Bính thử Kỷ hổ đầu
    # Tân quý phùng xà phúc lộc nhiêu
    thienPhuc = [None, 10, 9, 1, 12, 4, 3, 7, 6, 7, 6]
    try:
        return thienQuan[canNam], thienPhuc[canNam]
    except:
        raise Exception("Không tìm được Quan-Phúc")


def timCoThan(chiNam):
    if chiNam in [12, 1, 2]:
        return 3
    elif chiNam in [3, 4, 5]:
        return 6
    elif chiNam in [6, 7, 8]:
        return 9
    else:
        return 12


def timThienMa(chiNam):
    demNghich = chiNam % 4
    if demNghich == 1:
        return 3
    elif demNghich == 2:
        return 12
    elif demNghich == 3:
        return 9
    elif demNghich == 0:
        return 6
    else:
        raise Exception("Không tìm được Thiên mã")


def timPhaToai(chiNam):
    """Phá Toái theo Tử Vi Đẩu Số Tân Biên (mục 8.29 tr.11):
    Tý/Ngọ/Mão/Dậu -> Tỵ (6); Dần/Thân/Tỵ/Hợi -> Dậu (10); Thìn/Tuất/Sửu/Mùi -> Sửu (2).
    """
    mod = chiNam % 3
    if mod == 1:  # Tý(1), Mão(4), Ngọ(7), Dậu(10)
        return 6  # Tỵ
    elif mod == 0:  # Dần(3), Tỵ(6), Thân(9), Hợi(12)
        return 10  # Dậu
    elif mod == 2:  # Sửu(2), Thìn(5), Mùi(8), Tuất(11)
        return 2  # Sửu
    else:
        raise Exception("Không tìm được Phá toái")


def timTuongTinh(chiNam):
    """Khởi cung Tướng Tinh (cung Vượng của Tam Hợp năm sinh) cho Vòng Tướng Tinh Lạc Việt."""
    if chiNam in [1, 5, 9]:  # Thân, Tý, Thìn -> Tý
        return 1
    elif chiNam in [2, 6, 10]:  # Tỵ, Dậu, Sửu -> Dậu
        return 10
    elif chiNam in [3, 7, 11]:  # Dần, Ngọ, Tuất -> Ngọ
        return 7
    elif chiNam in [4, 8, 12]:  # Hợi, Mão, Mùi -> Mão
        return 4
    else:
        raise Exception("Không tìm được Tướng Tinh")


def tinhGioMatTroiThuc(
    nn,
    tt,
    nnnn,
    clock_hour,
    clock_minute,
    longitude=105.85,
    timezone=7.0,
    duongLich=True,
    use_true_solar_time=False,
    birth_region=None,
    use_historical_timezone=True,
    is_leap_month=False,
):
    """Tầng giờ sinh theo Bộ Quy tắc Lạc Việt (Phần A: A1–A3):
    giờ đồng hồ nơi sinh -> Lớp 1 (múi giờ pháp định lịch sử, mặc định BẬT)
    -> Lớp 2 (giờ mặt trời thật: lệch kinh độ + phương trình thời gian, mặc định TẮT)
    -> canh giờ -> Dạ Tý (23:00–23:59 cộng thêm 1 ngày âm) -> ngày sinh hiệu lực.
    """
    if duongLich:
        s_day, s_month, s_year = nn, tt, nnnn
    else:
        s_day, s_month, s_year = L2S(nn, tt, nnnn, is_leap_month, int(round(timezone)))
        if s_day == 0 or s_month == 0 or s_year == 0:
            raise ValueError("Ngày Âm lịch không hợp lệ (hoặc tháng này không phải tháng nhuận).")

    base_date = datetime.date(s_year, s_month, s_day)
    day_of_year = base_date.timetuple().tm_yday

    # Lớp 1: Múi giờ pháp định lịch sử Việt Nam (01/04/1947 – 12/06/1975)
    hist_start = datetime.date(1947, 4, 1)
    hist_end = datetime.date(1975, 6, 12)
    is_historical_period = hist_start <= base_date <= hist_end
    is_unknown_location = birth_region == "unknown"
    legal_timezone = float(timezone)
    hist_offset_minutes = 0.0

    if use_historical_timezone and birth_region not in ("other", "unknown") and is_historical_period:
        if birth_region not in ("bac", "nam"):
            raise ValueError(
                "Sinh trong giai đoạn 01/04/1947 – 12/06/1975 bắt buộc chọn Miền Bắc hoặc Miền Nam "
                "vì hai miền lệch múi giờ pháp định tới 1 tiếng (UTC+7 vs UTC+8)."
            )
        # Miền Nam dùng UTC+8 giai đoạn 01/04/1947–30/06/1955 và 01/01/1960–12/06/1975
        nam_utc8_p1 = datetime.date(1947, 4, 1) <= base_date <= datetime.date(1955, 6, 30)
        nam_utc8_p2 = datetime.date(1960, 1, 1) <= base_date <= datetime.date(1975, 6, 12)
        if birth_region == "nam" and (nam_utc8_p1 or nam_utc8_p2):
            legal_timezone = 8.0
            hist_offset_minutes = -60.0  # Quy đồng hồ UTC+8 về giờ chuẩn Đông Dương UTC+7
        else:
            legal_timezone = 7.0
            hist_offset_minutes = 0.0
    elif birth_region != "other":
        legal_timezone = 7.0
        # Nếu người dùng vẫn chọn tay UTC+8 ngoài giai đoạn lịch sử thì quy về UTC+7
        hist_offset_minutes = (7.0 - float(timezone)) * 60.0 if float(timezone) != 7.0 else 0.0

    # Lớp 2: Giờ Mặt Trời Thực (Phương trình thời gian + Lệch kinh độ) — MẶC ĐỊNH TẮT
    b_rad = 2.0 * math.pi * (day_of_year - 81) / 365.0
    eot_minutes = 9.87 * math.sin(2.0 * b_rad) - 7.53 * math.cos(b_rad) - 1.5 * math.sin(b_rad)

    ref_meridian = 105.0 if birth_region != "other" else 15.0 * legal_timezone
    lon_offset_minutes = 4.0 * (longitude - ref_meridian)
    solar_offset_minutes = (eot_minutes + lon_offset_minutes) if use_true_solar_time else 0.0
    total_offset_minutes = hist_offset_minutes + solar_offset_minutes

    clock_total = clock_hour * 60 + clock_minute
    adjusted_total_raw = clock_total + total_offset_minutes

    day_shift = 0
    if adjusted_total_raw < 0:
        day_shift = -1
    elif adjusted_total_raw >= 1440:
        day_shift = 1

    adjusted_total = int(round(adjusted_total_raw)) % 1440
    solar_hour = adjusted_total // 60
    solar_minute = adjusted_total % 60

    # Quy đổi sang Giờ Địa Chi (1=Tý 23:00-00:59, 2=Sửu 01:00-02:59, ...)
    chi_gio = ((solar_hour + 1) // 2) % 12 + 1

    # A3 · Dạ Tý: 23:00–23:59 thuộc NGÀY ÂM HÔM SAU (tính SAU khi hiệu chỉnh giờ); 00:00–00:59 giữ nguyên ngày
    is_da_ty = solar_hour == 23
    if is_da_ty:
        day_shift += 1

    adjusted_solar_date = base_date + datetime.timedelta(days=day_shift)
    eff_tz = 7 if birth_region != "other" else int(round(legal_timezone))
    if duongLich:
        eff_day, eff_month, eff_year = adjusted_solar_date.day, adjusted_solar_date.month, adjusted_solar_date.year
    else:
        eff_day, eff_month, eff_year, _ = S2L(
            adjusted_solar_date.day, adjusted_solar_date.month, adjusted_solar_date.year, timeZone=eff_tz
        )

    # Kiểm tra Giờ khe (±10 phút quanh mốc đổi giờ lẻ) HOẶC Không rõ nơi sinh (A4: lệch 1 tiếng -> dựng 2 lá số)
    dist_after_boundary = (adjusted_total + 60) % 120
    dist_to_boundary = min(dist_after_boundary, 120 - dist_after_boundary)
    is_gio_khe = dist_to_boundary <= 10
    gio_khe_neighbor = None
    gio_khe_neighbor_info = None
    if is_gio_khe or is_unknown_location:
        if is_unknown_location:
            # Không rõ nơi sinh -> coi như có thể lệch 1 tiếng (-60p, tương đương UTC+8 vs UTC+7)
            neighbor_raw = adjusted_total_raw - 60
        else:
            neighbor_raw = adjusted_total_raw - 20 if dist_after_boundary <= 10 else adjusted_total_raw + 20
        n_day_shift = -1 if neighbor_raw < 0 else (1 if neighbor_raw >= 1440 else 0)
        n_total = int(round(neighbor_raw)) % 1440
        n_hour = n_total // 60
        n_chi_gio = ((n_hour + 1) // 2) % 12 + 1
        # Nếu lệch -60p vẫn trùng canh giờ (vd: 08:30 -> 07:30 cùng giờ Thìn), dịch tiếp -120p sang canh kề
        if is_unknown_location and n_chi_gio == chi_gio:
            neighbor_raw = adjusted_total_raw - 120
            n_day_shift = -1 if neighbor_raw < 0 else (1 if neighbor_raw >= 1440 else 0)
            n_total = int(round(neighbor_raw)) % 1440
            n_hour = n_total // 60
            n_chi_gio = ((n_hour + 1) // 2) % 12 + 1
        n_is_da_ty = n_hour == 23
        if n_is_da_ty:
            n_day_shift += 1
        n_solar_date = base_date + datetime.timedelta(days=n_day_shift)
        if duongLich:
            n_day, n_month, n_year = n_solar_date.day, n_solar_date.month, n_solar_date.year
        else:
            n_day, n_month, n_year, _ = S2L(
                n_solar_date.day, n_solar_date.month, n_solar_date.year, timeZone=eff_tz
            )
        gio_khe_neighbor = diaChi[n_chi_gio]["tenChi"]
        gio_khe_neighbor_info = {
            "effective_day": n_day,
            "effective_month": n_month,
            "effective_year": n_year,
            "day_shift": n_day_shift,
            "is_da_ty": n_is_da_ty,
            "chi_gio": n_chi_gio,
            "chi_gio_ten": gio_khe_neighbor,
        }

    return {
        "effective_day": eff_day,
        "effective_month": eff_month,
        "effective_year": eff_year,
        "day_shift": day_shift,
        "is_da_ty": is_da_ty,
        "chi_gio": chi_gio,
        "chi_gio_ten": diaChi[chi_gio]["tenChi"],
        "clock_time": f"{clock_hour:02d}:{clock_minute:02d}",
        "solar_time": f"{solar_hour:02d}:{solar_minute:02d}",
        "use_true_solar_time": use_true_solar_time,
        "use_historical_timezone": use_historical_timezone,
        "birth_region": birth_region,
        "is_unknown_location": is_unknown_location,
        "legal_timezone": legal_timezone,
        "hist_offset_minutes": round(hist_offset_minutes, 1),
        "eot_minutes": round(eot_minutes, 1),
        "lon_offset_minutes": round(lon_offset_minutes, 1),
        "total_offset_minutes": round(total_offset_minutes, 1),
        "longitude": longitude,
        "timezone": legal_timezone,
        "is_gio_khe": is_gio_khe,
        "gio_khe_neighbor": gio_khe_neighbor,
        "gio_khe_neighbor_info": gio_khe_neighbor_info,
    }


def tinhSaoLuuNien(viewing_year):
    """Tính 9 sao Lưu niên theo Năm đang xem (Bộ Quy tắc Lạc Việt mục C6).
    - 6 sao bám Chi năm xem: L. Thái Tuế, L. Tang Môn, L. Bạch Hổ, L. Thiên Khốc, L. Thiên Hư, L. Thiên Mã.
    - 3 sao bám Can năm xem: L. Lộc Tồn, L. Kình Dương, L. Đà La.
    Trả về dict tách riêng khỏi lá số gốc.
    """
    can_xem = (viewing_year + 6) % 10 + 1
    chi_xem = (viewing_year + 8) % 12 + 1
    can_ten = thienCan[can_xem]["tenCan"]
    chi_ten = diaChi[chi_xem]["tenChi"]

    cung_map = {str(i): [] for i in range(1, 13)}

    def add_star(pos, name):
        cung_map[str(pos)].append(name)

    # 6 sao bám Chi năm xem
    add_star(chi_xem, "L. Thái Tuế")
    add_star(dichCung(chi_xem, 2), "L. Tang Môn")
    add_star(dichCung(chi_xem, 8), "L. Bạch Hổ")
    add_star(dichCung(7, -chi_xem + 1), "L. Thiên Khốc")
    add_star(dichCung(7, chi_xem - 1), "L. Thiên Hư")
    add_star(timThienMa(chi_xem), "L. Thiên Mã")

    # 3 sao bám Can năm xem
    vi_tri_loc_ton = thienCan[can_xem]["vitriDiaBan"]
    add_star(vi_tri_loc_ton, "L. Lộc Tồn")
    add_star(dichCung(vi_tri_loc_ton, 1), "L. Kình Dương")
    add_star(dichCung(vi_tri_loc_ton, -1), "L. Đà La")

    return {
        "viewing_year": viewing_year,
        "can_chi": f"{can_ten} {chi_ten}",
        "by_cung": cung_map,
    }


def timTriet(canNam):
    # Giáp Kỷ, Thân Dậu cung
    if canNam in [1, 6]:
        return 9, 10

    # Ất Canh, Ngọ Mùi cung
    elif canNam in [2, 7]:
        return 7, 8

    # Bính Tân, Thìn Tị cung
    elif canNam in [3, 8]:
        return 5, 6

    # Đinh Nhâm, Dần Mão cung
    elif canNam in [4, 9]:
        return 3, 4

    # Mậu Quý, Tý Sửu cung
    elif canNam in [5, 10]:
        return 1, 2
    else:
        raise Exception("Không tìm được Triệt")


def timLuuTru(canNam):
    maTranLuuHa = [None, 10, 11, 8, 5, 6, 7, 9, 4, 12, 3]
    maTranThienTru = [None, 6, 7, 1, 6, 7, 9, 3, 7, 10, 11]
    try:
        return maTranLuuHa[canNam], maTranThienTru[canNam]
    except:
        raise Exception("Không tìm được Lưu - Trù")
