package no.nav.pto_admin.service

import com.nimbusds.jwt.JWTClaimsSet
import no.nav.common.auth.context.AuthContext
import no.nav.pto_admin.auth.GruppeTilgang
import org.springframework.stereotype.Service
import reactor.core.publisher.Mono
import reactor.util.context.ContextView

@Service
class AuthService(private val gruppeTilgang: GruppeTilgang) {

    fun hentInnloggetBrukerNavn(): Mono<String> {
        return getLoggedInUserToken()
            .mapNotNull { it.getStringClaim("NAVident") }
            .switchIfEmpty(Mono.error(RuntimeException("NAVident claim was null")))
    }

    fun harFullTilgang(): Mono<Boolean> {
        return getLoggedInUserToken().map { gruppeTilgang.harFullTilgang(it) }
    }

    private fun getLoggedInUserToken(): Mono<JWTClaimsSet> {
        return Mono.deferContextual { ctx: ContextView ->
            if (ctx.hasKey("authContext")) {
                val authContext = ctx.get<AuthContext>("authContext")
                return@deferContextual Mono.just(authContext.idToken.jwtClaimsSet)
            }
            Mono.error { RuntimeException("ID token claims not found") }
        }
    }
}
