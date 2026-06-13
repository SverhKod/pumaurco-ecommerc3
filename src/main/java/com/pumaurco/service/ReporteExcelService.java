package com.pumaurco.service;

import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

@Service
public class ReporteExcelService {

    public XSSFWorkbook generarPlantilla() {
        return new XSSFWorkbook();
    }
}
