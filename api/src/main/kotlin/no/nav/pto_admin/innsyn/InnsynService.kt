package no.nav.pto_admin.innsyn

import java.io.ByteArrayOutputStream
import java.time.LocalDate
import no.nav.pto_admin.innsyn.client.AoKontorClient
import no.nav.pto_admin.innsyn.client.VeilarbaktivitetClient
import no.nav.pto_admin.innsyn.client.VeilarbdialogClient
import no.nav.pto_admin.innsyn.client.VeilarboppfolgingClient
import org.apache.poi.ss.usermodel.Sheet
import org.apache.poi.ss.util.WorkbookUtil
import org.apache.poi.xssf.usermodel.XSSFWorkbook
import org.slf4j.LoggerFactory
import org.springframework.stereotype.Service
import tools.jackson.databind.node.ArrayNode


@Service
class InnsynService(
    private val aoKontorClient: AoKontorClient,
    private val veilarboppfolgingClient: VeilarboppfolgingClient,
    private val veilarbdialogClient: VeilarbdialogClient,
    private val veilarbaktivitetClient: VeilarbaktivitetClient,
) {
    private val log = LoggerFactory.getLogger(this::class.java)

    fun hentInnsynsdata(
        ident: String,
        token: String,
        kildesystem: Kildesystem,
        fraDato: LocalDate? = null,
        tilDato: LocalDate? = null,
    ): ByteArray {
        log.info("Henter innsynsdata fra kildesystem ${kildesystem.name}")
        val data = when (kildesystem) {
            Kildesystem.AO_KONTOR -> aoKontorClient.hentInnsynsdata(
                ident = ident,
                token = token,
            )
            Kildesystem.VEILARBOPPFOLGING -> veilarboppfolgingClient.hentInnsynsdata(
                fnr = ident,
                token = token,
                fraDato = fraDato,
                tilDato = tilDato,
            )
            Kildesystem.VEILARBDIALOG -> veilarbdialogClient.hentInnsynsdata(
                fnr = ident,
                token = token,
                fraDato = fraDato,
                tilDato = tilDato,
            )
            Kildesystem.VEILARBAKTIVITET -> veilarbaktivitetClient.hentInnsynsdata(
                fnr = ident,
                token = token,
                fraDato = fraDato,
                tilDato = tilDato,
            )
        }
        log.info("Konverterer data til excelfil")
        return konverterTilExcelfil(data)
    }

    fun konverterTilExcelfil(data: BrukerdataUttrekk): ByteArray {
        try {
            XSSFWorkbook().use { workbook ->
                ByteArrayOutputStream().use { outputStream ->
                    data.tabeller.forEach { tabell ->
                        val sheet = workbook.createSheet(WorkbookUtil.createSafeSheetName(tabell.navn))
                        addHeaderRow(sheet, tabell)
                        tabell.rader.forEach { rad ->
                            addDataRow(sheet, rad)
                        }
                    }

                    workbook.write(outputStream)
                    return outputStream.toByteArray()
                }
            }
        } catch (exception: Exception) {
            log.error("Kunne ikke konvertere til excelfil: ${exception.message}", exception)
            throw RuntimeException("Failed to create Excel workbook", exception)
        }
    }

    private fun addHeaderRow(sheet: Sheet, tabell: TabellUttrekk) {
        val headerRow = sheet.createRow(0)
        tabell.kolonner.forEachIndexed { index, kolonnenavn ->
            headerRow.createCell(index).setCellValue(kolonnenavn)
        }
    }

    private fun addDataRow(
        sheet: Sheet,
        rad: ArrayNode,
    ) {
        val dataRow = sheet.createRow(sheet.lastRowNum + 1)
        rad.forEachIndexed { index, node ->
            val verdi = if (node.isContainer) node.toString() else node.asString()
            dataRow.createCell(index).setCellValue(verdi)
        }
    }
}
