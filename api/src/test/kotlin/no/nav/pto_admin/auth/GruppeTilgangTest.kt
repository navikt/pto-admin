package no.nav.pto_admin.auth

import com.nimbusds.jwt.JWTClaimsSet
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test

class GruppeTilgangTest {

    private val gruppeTilgang = GruppeTilgang(POAO_ADMIN_GRUPPE, INNSYN_GRUPPE)

    @Test
    fun admingruppe_gir_full_tilgang() {
        assertTrue(gruppeTilgang.harFullTilgang(claims(listOf(POAO_ADMIN_GRUPPE))))
    }

    @Test
    fun kun_innsynsgruppe_gir_ikke_full_tilgang() {
        assertFalse(gruppeTilgang.harFullTilgang(claims(listOf(INNSYN_GRUPPE))))
    }

    @Test
    fun uten_konfigurert_admingruppe_gis_full_tilgang() {
        val ukonfigurert = GruppeTilgang(poaoAdminGruppeId = "", innsynGruppeId = "")

        assertTrue(ukonfigurert.harFullTilgang(claims(emptyList())))
    }

    private fun claims(grupper: List<String>): JWTClaimsSet =
        JWTClaimsSet.Builder().claim("groups", grupper).build()

    companion object {
        private const val POAO_ADMIN_GRUPPE = "poao-admin-gruppe"
        private const val INNSYN_GRUPPE = "innsyn-gruppe"
    }
}
