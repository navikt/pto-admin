package no.nav.pto_admin.innsyn.client

import java.time.LocalDate
import no.nav.common.json.JsonUtils
import no.nav.pto_admin.innsyn.BrukerdataUttrekk
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody

class VeilarboppfolgingClient(
    private val baseUrl: String,
    private val exchangeToken: (String) -> String,
    private val httpClient: OkHttpClient,
) {
    private val mediaTypeJson = "application/json".toMediaType()

    fun hentInnsynsdata(
        fnr: String,
        token: String,
        fraDato: LocalDate?,
        tilDato: LocalDate?,
    ): BrukerdataUttrekk {
        val innsynRequest = InnsynRequest(
            fnr = fnr,
            fraDato = fraDato,
            tilDato = tilDato,
        )
        val body = JsonUtils.toJson(innsynRequest).toRequestBody(mediaTypeJson)
        val request: Request = Request.Builder()
            .url("$baseUrl/veilarboppfolging/api/admin/innsyn")
            .addHeader("Authorization", "Bearer ${exchangeToken(token)}")
            .post(body)
            .build()

        httpClient.newCall(request).execute().use { response ->
            if (!response.isSuccessful) {
                throw RuntimeException("Klarte ikke å hente innsynsdata fra veilarboppfølging. Status: ${response.code}")
            }
            val body = response.body?.string() ?: throw RuntimeException("Response body is null")
            return JsonUtils.fromJson(body, BrukerdataUttrekk::class.java)
        }
    }

    private data class InnsynRequest(
        val fnr: String,
        val fraDato: LocalDate?,
        val tilDato: LocalDate?,
    )
}