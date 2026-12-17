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
        PathPatternParser().parse("/api/innsyn/**"),
        PathPatternParser().parse("/api/auth/me"),
    )

    fun harTilgang(path: PathContainer, claims: JWTClaimsSet): Boolean {
        val grupper = claims.getStringListClaim("groups") ?: emptyList()

        if (poaoAdminGruppeId in grupper) return true
        if (innsynGruppeId in grupper) return innsynStier.any { it.matches(path) }
        return false
    }
}
