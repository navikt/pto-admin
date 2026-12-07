package no.nav.pto_admin.innsyn

import no.nav.common.auth.context.AuthContext
import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import org.springframework.web.server.ResponseStatusException
import reactor.core.publisher.Mono

@RestController
@RequestMapping("/api/innsyn")
class InnsynController(
    private val innsynService: InnsynService,
) {
    @PostMapping("/aokontor")
    fun hentInnsynsdataFraAoKontor(@RequestBody request: InnsynRequest): ByteArray {
        val token = getTokenFromContext().block() ?: throw ResponseStatusException(HttpStatus.UNAUTHORIZED)

        return innsynService.hentInnsynsdata(
            ident = request.ident,
            token = token,
            kildesystem = Kildesystem.AO_KONTOR,
        )
    }

    private fun getTokenFromContext(): Mono<String> =
        Mono.deferContextual { ctx ->
            ctx.getOrEmpty<AuthContext>("authContext")
                .map { Mono.just(it.idToken.serialize()) }
                .orElseGet { Mono.error(ResponseStatusException(HttpStatus.UNAUTHORIZED)) }
        }

    data class InnsynRequest(val ident: String)
}
