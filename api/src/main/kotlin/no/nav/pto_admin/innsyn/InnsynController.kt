package no.nav.pto_admin.innsyn

import java.time.LocalDate
import no.nav.common.auth.context.AuthContext
import org.springframework.http.ContentDisposition
import org.springframework.http.HttpHeaders
import org.springframework.http.HttpStatus
import org.springframework.http.MediaType
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import org.springframework.web.server.ResponseStatusException
import reactor.core.publisher.Mono
import reactor.core.scheduler.Schedulers

@RestController
@RequestMapping("/api/innsyn")
class InnsynController(
    private val innsynService: InnsynService,
) {
    @PostMapping("/aokontor")
    fun hentInnsynsdataFraAoKontor(@RequestBody request: InnsynRequest): Mono<ResponseEntity<ByteArray>> =
        getTokenFromContext()
            .publishOn(Schedulers.boundedElastic())
            .map { token ->
                innsynService.hentInnsynsdata(
                    ident = request.ident,
                    token = token,
                    kildesystem = Kildesystem.AO_KONTOR,
                )
            }
            .map { fil -> excelfilResponse(fil, Kildesystem.AO_KONTOR.filnavn) }

    @PostMapping("/veilarboppfolging")
    fun hentInnsynsdataFraVeilarboppfolging(@RequestBody request: InnsynRequestMedPeriode): Mono<ResponseEntity<ByteArray>> =
        getTokenFromContext()
            .publishOn(Schedulers.boundedElastic())
            .map { token ->
                innsynService.hentInnsynsdata(
                    ident = request.fnr,
                    token = token,
                    kildesystem = Kildesystem.VEILARBOPPFOLGING,
                    fraDato = request.fraDato,
                    tilDato = request.tilDato,
                )
            }
            .map { fil -> excelfilResponse(fil, Kildesystem.VEILARBOPPFOLGING.filnavn) }

    @PostMapping("/veilarbdialog")
    fun hentInnsynsdataFraVeilarbdialog(@RequestBody request: InnsynRequestMedPeriode): Mono<ResponseEntity<ByteArray>> =
        getTokenFromContext()
            .publishOn(Schedulers.boundedElastic())
            .map { token ->
                innsynService.hentInnsynsdata(
                    ident = request.fnr,
                    token = token,
                    kildesystem = Kildesystem.VEILARBDIALOG,
                    fraDato = request.fraDato,
                    tilDato = request.tilDato,
                )
            }
            .map { fil -> excelfilResponse(fil, Kildesystem.VEILARBDIALOG.filnavn) }

    @PostMapping("/veilarbaktivitet")
    fun hentInnsynsdataFraVeilarbaktivitet(@RequestBody request: InnsynRequestMedPeriode): Mono<ResponseEntity<ByteArray>> =
        getTokenFromContext()
            .publishOn(Schedulers.boundedElastic())
            .map { token ->
                innsynService.hentInnsynsdata(
                    ident = request.fnr,
                    token = token,
                    kildesystem = Kildesystem.VEILARBAKTIVITET,
                    fraDato = request.fraDato,
                    tilDato = request.tilDato,
                )
            }
            .map { fil -> excelfilResponse(fil, Kildesystem.VEILARBAKTIVITET.filnavn) }

    private fun excelfilResponse(fil: ByteArray, filnavn: String): ResponseEntity<ByteArray> =
        ResponseEntity.ok()
            .header(
                HttpHeaders.CONTENT_DISPOSITION,
                ContentDisposition.attachment().filename(filnavn).build().toString(),
            )
            .contentType(EXCEL_MEDIA_TYPE)
            .body(fil)

    private fun getTokenFromContext(): Mono<String> =
        Mono.deferContextual { ctx ->
            ctx.getOrEmpty<AuthContext>("authContext")
                .map { Mono.just(it.idToken.serialize()) }
                .orElseGet { Mono.error(ResponseStatusException(HttpStatus.UNAUTHORIZED)) }
        }

    data class InnsynRequest(val ident: String)

    data class InnsynRequestMedPeriode(
        val fnr: String,
        val fraDato: LocalDate?,
        val tilDato: LocalDate?,
    )

    companion object {
        private val EXCEL_MEDIA_TYPE =
            MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
    }
}
