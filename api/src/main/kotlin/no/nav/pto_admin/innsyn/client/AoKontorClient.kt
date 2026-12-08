package no.nav.pto_admin.innsyn.client

import no.nav.pto_admin.innsyn.BrukerdataUttrekk
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import tools.jackson.databind.DeserializationFeature
import tools.jackson.databind.cfg.DateTimeFeature
import tools.jackson.databind.json.JsonMapper
import tools.jackson.module.kotlin.KotlinModule

class AoKontorClient(
    private val baseUrl: String,
    private val exchangeToken: (String) -> String,
    private val httpClient: OkHttpClient,
) {
    private val objectMapper: JsonMapper = JsonMapper.builder()
        .addModule(KotlinModule.Builder().build())
        .disable(DateTimeFeature.WRITE_DATES_AS_TIMESTAMPS)
        .disable(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES)
        .build()

    private val mediaTypeJson = "application/json".toMediaType()

    fun hentInnsynsdata(ident: String, token: String): BrukerdataUttrekk {
        val body = objectMapper.writeValueAsString(IdentInputBody(ident)).toRequestBody(mediaTypeJson)
        val request: Request = Request.Builder()
            .url("$baseUrl/admin/innsyn")
            .addHeader("Authorization", "Bearer ${exchangeToken(token)}")
            .post(body)
            .build()

        httpClient.newCall(request).execute().use { response ->
            if (!response.isSuccessful) {
                throw RuntimeException("Klarte ikke å hente innsynsdata fra ao-kontor. Status: ${response.code}")
            }
            val body = response.body?.string() ?: throw RuntimeException("Response body is null")
            return objectMapper.readValue(body, BrukerdataUttrekk::class.java)
        }
    }

    private data class IdentInputBody(val ident: String)
}