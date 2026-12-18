package no.nav.pto_admin.auth

import com.nimbusds.jwt.JWTClaimsSet
import org.springframework.http.server.PathContainer
import org.springframework.web.util.pattern.PathPattern
import org.springframework.web.util.pattern.PathPatternParser

class GruppeTilgang(
    private val poaoAdminGruppeId: String,
    private val innsynGruppeId: String,
) {
    private val innsynStier: List<PathPattern> = listOf(
        "/",
        "/index.html",
        "/assets/**",
        "/favicon.ico",
        "/manifest.json",
        "/api/innsyn/**",
        "/api/auth/me",
    ).map { PathPatternParser().parse(it) }

    private val erAktivert: Boolean = poaoAdminGruppeId.isNotBlank()

    fun harTilgang(path: PathContainer, claims: JWTClaimsSet): Boolean {
        if (harFullTilgang(claims)) return true
        if (innsynGruppeId in grupper(claims)) return innsynStier.any { it.matches(path) }
        return false
    }

    fun harFullTilgang(claims: JWTClaimsSet): Boolean =
        !erAktivert || poaoAdminGruppeId in grupper(claims)

    private fun grupper(claims: JWTClaimsSet): List<String> =
        claims.getStringListClaim("groups") ?: emptyList()
}
